package xyz.etworks.thistlelearn;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.OpenableColumns;
import android.speech.tts.TextToSpeech;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

/** Shows the workbook, and does for it what a page can't: a voice, files, storage and the reminder. */
public class MainActivity extends Activity {
    private static final String TAG = "ThistleLearn", HOME = "https://learn.local/";
    private static final int OPEN = 1, SAVE = 2, ALLOW = 3, MOST = 40 << 20;

    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService work = Executors.newSingleThreadExecutor();
    private final Map<String, byte[]> going = new ConcurrentHashMap<>();
    private final AtomicInteger next = new AtomicInteger();
    private FrameLayout frame;
    private WebView web;
    private TextToSpeech tts;
    private int voice; // 0 while it starts, 1 when it can speak, -1 when there is none
    private final java.util.Map<Integer, String> voiceAsked = new java.util.LinkedHashMap<>();
    private int asking = -1, allowing = -1;
    private byte[] toSave;
    private String time = "";

    private boolean testing() {
        return (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        frame = new FrameLayout(this);
        frame.setFitsSystemWindows(true);
        frame.setBackgroundColor(getColor(R.color.top));
        setContentView(frame);
        tts = new TextToSpeech(this, s -> main.post(() -> {
            voice = -1;
            try {
                if (s == TextToSpeech.SUCCESS && tts != null) voice = 1;
            } catch (RuntimeException e) {
                Log.w(TAG, "voice", e);
            }
            for (java.util.Map.Entry<Integer, String> e : voiceAsked.entrySet()) heard(e.getKey(), e.getValue());
            voiceAsked.clear();
        }));
        show();
    }

    private void show() {
        try {
            web = new WebView(this);
        } catch (RuntimeException e) { // it's being updated, or has been turned off
            TextView t = new TextView(this);
            t.setText("Thistle Learn needs “Android System WebView”. Turn it on or update it in the Play Store, then open Thistle Learn again.");
            t.setPadding(48, 200, 48, 48);
            frame.addView(t);
            return;
        }
        web.setBackgroundColor(getColor(R.color.top));
        frame.addView(web);
        if (testing()) WebView.setWebContentsDebuggingEnabled(true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        web.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void call(int id, String op, String args) {
                work.execute(() -> run(id, op, args));
            }
        }, "LearnNative"); // only the app's own pages are ever shown here
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return serve(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (r.getUrl().toString().startsWith(HOME)) return false;
                link(r.getUrl());
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                Log.w(TAG, "the page's process went");
                frame.removeView(v);
                v.destroy();
                main.post(MainActivity.this::show);
                return true;
            }
        });
        web.loadUrl(HOME + "index.html" + (testing() && getIntent().getBooleanExtra("try", false) ? "?try" : ""));
    }

    private WebResourceResponse serve(Uri u) {
        String p = String.valueOf(u.getPath());
        try {
            if (!u.toString().startsWith(HOME)) throw new IOException("elsewhere");
            byte[] b = p.startsWith("/blob/") ? going.remove(p.substring(6)) : null;
            String t = p.endsWith(".js") ? "text/javascript" : p.endsWith(".css") ? "text/css" : p.endsWith(".html") ? "text/html" : p.endsWith(".svg") ? "image/svg+xml" : p.endsWith(".png") ? "image/png" : p.endsWith(".woff") ? "font/woff" : p.endsWith(".webmanifest") ? "application/manifest+json" : "application/octet-stream";
            WebResourceResponse r = new WebResourceResponse(t, "utf-8", b != null ? new ByteArrayInputStream(b) : getAssets().open(p.substring(1)));
            r.setResponseHeaders(Collections.singletonMap("Cache-Control", "no-store"));
            return r;
        } catch (IOException | RuntimeException e) {
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", new HashMap<>(), new ByteArrayInputStream(new byte[0]));
        }
    }

    // ------------------------------------------------------------------------------------------------ answers

    private void answer(int id, JSONObject o) {
        js("window.learnReply(" + id + ",true," + o + ")");
    }

    private void refuse(int id, Throwable e) {
        Log.w(TAG, "refused", e);
        String s = e instanceof IOException && e.getMessage() != null && e.getMessage().endsWith(".") ? e.getMessage() : "That didn't work.";
        js("window.learnReply(" + id + ",false," + JSONObject.quote(s) + ")");
    }

    private void js(String s) {
        main.post(() -> {
            if (web != null) web.evaluateJavascript(s, null);
        });
    }

    private File progress() {
        return new File(getFilesDir(), "progress.json");
    }

    /** Swaps the new file in whole, so a phone that runs out of power can't leave half of one. */
    private static void write(File f, String s) throws IOException {
        File t = new File(f.getPath() + ".new");
        Files.write(t.toPath(), s.getBytes(StandardCharsets.UTF_8));
        Files.move(t.toPath(), f.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
    }

    private void run(int id, String op, String json) {
        try {
            JSONObject a = new JSONObject(json), o = new JSONObject();
            switch (op) {
                case "get": answer(id, progress().exists() ? o.put("text", new String(Files.readAllBytes(progress().toPath()), StandardCharsets.UTF_8)) : o); break;
                case "put": write(progress(), a.getString("text")); answer(id, o); break;
                case "voice": main.post(() -> { if (voice == 0) voiceAsked.put(id, a.optString("lang")); else heard(id, a.optString("lang")); }); break;
                case "speak": main.post(() -> speak(id, a)); break;
                case "hush": main.post(() -> { if (tts != null) tts.stop(); }); answer(id, o); break;
                case "copy": main.post(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("Thistle Learn", a.optString("text")))); answer(id, o); break;
                case "open": choose(id, OPEN, new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")); break;
                case "save": {
                    byte[] b = a.getString("text").getBytes(StandardCharsets.UTF_8);
                    main.post(() -> toSave = b);
                    choose(id, SAVE, new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(a.optString("type", "text/plain")).putExtra(Intent.EXTRA_TITLE, a.getString("name")));
                    break;
                }
                case "remind": main.post(() -> remind(id, a.optString("time"))); break;
                case "result":
                    if (!testing()) throw new IOException("no");
                    write(new File(getFilesDir(), "result.txt"), a.getString("text"));
                    answer(id, o);
                    break;
                default: throw new IOException("This version can't do that.");
            }
        } catch (IOException | JSONException | RuntimeException e) {
            refuse(id, e);
        }
    }

    // -------------------------------------------------------------------------------------------------- voice

    private boolean speaks(String lang) {
        try {
            return voice > 0 && tts != null && tts.setLanguage(Locale.forLanguageTag(lang)) >= TextToSpeech.LANG_AVAILABLE;
        } catch (RuntimeException e) {
            Log.w(TAG, "voice", e);
            return false;
        }
    }

    private void heard(int id, String lang) {
        try {
            answer(id, new JSONObject().put("ready", speaks(lang)));
        } catch (JSONException e) {
            refuse(id, e);
        }
    }

    private void speak(int id, JSONObject a) {
        JSONArray l = a.optJSONArray("lines");
        if (l == null || !speaks(a.optString("lang"))) {
            refuse(id, new IOException("There is no voice for this language."));
            return;
        }
        tts.stop();
        tts.setSpeechRate((float) a.optDouble("rate", 1));
        for (int i = 0; i < l.length(); i++) {
            JSONObject x = l.optJSONObject(i);
            if (x == null) continue;
            tts.setPitch(new float[]{1f, 0.8f, 1.2f, 0.9f}[x.optInt("who") & 3]); // so that two people don't sound like one
            tts.speak(x.optString("text"), TextToSpeech.QUEUE_ADD, null, "l" + i);
        }
        answer(id, new JSONObject());
    }

    // ----------------------------------------------------------------------------------------------- reminder

    private void remind(int id, String t) {
        time = t;
        if (!t.isEmpty() && Build.VERSION.SDK_INT >= 33 && !getSystemService(NotificationManager.class).areNotificationsEnabled()) {
            allowing = id;
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, ALLOW);
        } else reminded(id);
    }

    @Override
    public void onRequestPermissionsResult(int what, String[] p, int[] r) {
        int id = allowing;
        allowing = -1;
        if (id >= 0) reminded(id);
    }

    private void reminded(int id) {
        boolean on = !time.isEmpty() && getSystemService(NotificationManager.class).areNotificationsEnabled();
        Reminder.set(this, on ? time : "");
        try {
            answer(id, new JSONObject().put("on", on));
        } catch (JSONException e) {
            refuse(id, e);
        }
    }

    // ------------------------------------------------------------------------------------------- files and links

    private void choose(int id, int what, Intent i) {
        main.post(() -> {
            if (asking >= 0) answer(asking, new JSONObject()); // an older question nobody will answer
            asking = id;
            try {
                startActivityForResult(i, what);
            } catch (RuntimeException e) {
                asking = -1;
                refuse(id, new IOException("This phone has no app for that."));
            }
        });
    }

    @Override
    protected void onActivityResult(int what, int how, Intent i) {
        int id = asking;
        asking = -1;
        byte[] b = toSave;
        toSave = null;
        if (id < 0) return;
        Uri u = how == RESULT_OK && i != null ? i.getData() : null;
        if (u == null || !"content".equals(u.getScheme())) {
            answer(id, new JSONObject());
            return;
        }
        work.execute(() -> {
            try {
                JSONObject o = new JSONObject();
                if (what == SAVE) {
                    try (OutputStream s = getContentResolver().openOutputStream(u, "wt")) {
                        if (s == null || b == null) throw new IOException("It couldn't be saved.");
                        s.write(b);
                    }
                    answer(id, o.put("saved", true));
                    return;
                }
                String k = String.valueOf(next.incrementAndGet());
                going.put(k, bytes(u));
                answer(id, o.put("name", nameOf(u)).put("blob", HOME + "blob/" + k));
            } catch (IOException | JSONException | RuntimeException e) {
                refuse(id, e);
            }
        });
    }

    private byte[] bytes(Uri u) throws IOException {
        try (InputStream in = getContentResolver().openInputStream(u)) {
            if (in == null) throw new IOException("That file can't be opened.");
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0; ) {
                o.write(b, 0, n);
                if (o.size() > MOST) throw new IOException("That file is over 40 MB.");
            }
            return o.toByteArray();
        }
    }

    private String nameOf(Uri u) {
        try (Cursor q = getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (q != null && q.moveToFirst() && q.getString(0) != null) return q.getString(0);
        } catch (RuntimeException e) {
            // it needn't have one
        }
        return "file";
    }

    private void link(Uri u) {
        if (!String.valueOf(u.getScheme()).matches("https?")) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException e) {
            Log.i(TAG, "nothing opens that");
        }
    }

    // ------------------------------------------------------------------------------------------- coming and going

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.evaluateJavascript("window.learnKeep&&window.learnKeep()", null);
        if (tts != null) tts.stop();
    }

    @Override
    public void onBackPressed() {
        if (web == null) {
            super.onBackPressed();
            return;
        }
        web.evaluateJavascript("!!(window.learnBack&&window.learnBack())", v -> {
            if (!"true".equals(v)) moveTaskToBack(true);
        });
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        tts = null;
        if (web != null) {
            frame.removeView(web);
            web.destroy();
        }
        web = null;
        work.shutdown();
        super.onDestroy();
    }
}
