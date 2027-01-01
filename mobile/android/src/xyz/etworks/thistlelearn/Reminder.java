package xyz.etworks.thistlelearn;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import java.util.Calendar;

/** Once a day, at about the time that was chosen. Android may move it by some minutes to save power. */
public class Reminder extends BroadcastReceiver {
    private static final String KEY = "time", CHANNEL = "daily";

    private static PendingIntent alarm(Context c) {
        return PendingIntent.getBroadcast(c, 1, new Intent(c, Reminder.class).setAction("remind"), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** @param time such as 18:30, or empty for none */
    static void set(Context c, String time) {
        c.getSharedPreferences("reminder", Context.MODE_PRIVATE).edit().putString(KEY, time).apply();
        AlarmManager a = c.getSystemService(AlarmManager.class);
        a.cancel(alarm(c));
        if (!time.matches("\\d\\d:\\d\\d")) return;
        Calendar t = Calendar.getInstance();
        t.set(Calendar.HOUR_OF_DAY, Integer.parseInt(time.substring(0, 2)));
        t.set(Calendar.MINUTE, Integer.parseInt(time.substring(3)));
        t.set(Calendar.SECOND, 0);
        if (t.getTimeInMillis() <= System.currentTimeMillis()) t.add(Calendar.DATE, 1);
        a.setInexactRepeating(AlarmManager.RTC_WAKEUP, t.getTimeInMillis(), AlarmManager.INTERVAL_DAY, alarm(c));
    }

    @Override
    public void onReceive(Context c, Intent i) {
        if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction())) {
            set(c, c.getSharedPreferences("reminder", Context.MODE_PRIVATE).getString(KEY, ""));
            return;
        }
        NotificationManager n = c.getSystemService(NotificationManager.class);
        n.createNotificationChannel(new NotificationChannel(CHANNEL, "Daily reminder", NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(c, 2, new Intent(c, MainActivity.class).setAction(Intent.ACTION_MAIN), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        n.notify(1, new Notification.Builder(c, CHANNEL).setSmallIcon(R.drawable.note).setColor(0xffc46b78).setContentTitle("Time for your words").setContentText("A few minutes today keeps them fresh.").setContentIntent(open).setAutoCancel(true).build());
    }
}
