import AVFoundation
import UIKit
import UniformTypeIdentifiers
import UserNotifications
import WebKit

// The same workbook as on Android and the web, with the iPhone's voice, files, storage and notifications joined on.

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?

    func application(_ app: UIApplication, didFinishLaunchingWithOptions options: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        let w = UIWindow(frame: UIScreen.main.bounds)
        w.rootViewController = Page()
        w.makeKeyAndVisible()
        window = w
        return true
    }

    func applicationDidEnterBackground(_ app: UIApplication) {
        // a moment to finish writing down what was being done
        let t = app.beginBackgroundTask()
        (window?.rootViewController as? Page)?.keep()
        DispatchQueue.main.asyncAfter(deadline: .now() + 3) { app.endBackgroundTask(t) }
    }
}

struct Said: Error { let text: String }

final class Page: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, WKURLSchemeHandler, UIDocumentPickerDelegate {
    private var web: WKWebView!
    private let voice = AVSpeechSynthesizer()
    private let disk = DispatchQueue(label: "disk")
    private var going: [String: Data] = [:]
    private var count = 0
    private var asking: (id: Int, saving: Bool)?
    private let trying = CommandLine.arguments.contains("--try")

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    private static func colour(_ r: Int, _ g: Int, _ b: Int) -> UIColor { UIColor(red: CGFloat(r) / 255, green: CGFloat(g) / 255, blue: CGFloat(b) / 255, alpha: 1) }

    override func viewDidLoad() {
        super.viewDidLoad()
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(self, forURLScheme: "learn")
        c.userContentController.add(self, name: "learn")
        web = WKWebView(frame: .zero, configuration: c)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = Page.colour(0x2b, 0x16, 0x22)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        // the page keeps clear of the clock and the line at the bottom, which get the colours of what's next to them
        view.backgroundColor = Page.colour(0x0f, 0x08, 0x0c)
        let top = UIView()
        top.backgroundColor = Page.colour(0x2b, 0x16, 0x22)
        for v in [top, web!] { v.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(v) }
        let safe = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            top.topAnchor.constraint(equalTo: view.topAnchor), top.leadingAnchor.constraint(equalTo: view.leadingAnchor), top.trailingAnchor.constraint(equalTo: view.trailingAnchor), top.bottomAnchor.constraint(equalTo: safe.topAnchor),
            web.topAnchor.constraint(equalTo: safe.topAnchor), web.leadingAnchor.constraint(equalTo: safe.leadingAnchor), web.trailingAnchor.constraint(equalTo: safe.trailingAnchor), web.bottomAnchor.constraint(equalTo: safe.bottomAnchor),
        ])
        load()
    }

    private func load() { web.load(URLRequest(url: URL(string: "learn://app/index.html" + (trying ? "?try" : ""))!)) }

    func webViewWebContentProcessDidTerminate(_ v: WKWebView) { load() }

    func webView(_ v: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url else { return decisionHandler(.cancel) }
        if u.scheme == "learn" || u.scheme == "about" { return decisionHandler(.allow) }
        decisionHandler(.cancel)
        link(u)
    }

    func webView(_ v: WKWebView, createWebViewWith c: WKWebViewConfiguration, for a: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let u = a.request.url { link(u) }
        return nil
    }

    private func link(_ u: URL) { if ["https", "http"].contains(u.scheme ?? "") { UIApplication.shared.open(u) } }

    // ---------------------------------------------------------------------------------------- the app's own pages

    func webView(_ v: WKWebView, start task: WKURLSchemeTask) {
        let u = task.request.url!, p = u.path
        var d: Data?
        if p.hasPrefix("/blob/") { d = going.removeValue(forKey: String(p.dropFirst(6))) } else if !p.contains("..") { d = try? Data(contentsOf: Bundle.main.bundleURL.appendingPathComponent("web" + p)) }
        let types = ["html": "text/html", "js": "text/javascript", "css": "text/css", "png": "image/png", "svg": "image/svg+xml", "woff": "font/woff", "webmanifest": "application/manifest+json"]
        let type = types[u.pathExtension] ?? "application/octet-stream"
        let r = HTTPURLResponse(url: u, statusCode: d == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": type.hasPrefix("text/") ? type + "; charset=utf-8" : type, "Content-Length": String(d?.count ?? 0), "Cache-Control": "no-store"])!
        task.didReceive(r)
        if let d { task.didReceive(d) }
        task.didFinish()
    }

    func webView(_ v: WKWebView, stop task: WKURLSchemeTask) {}

    // ------------------------------------------------------------------------------------------------ answers

    private func js(_ s: String) { DispatchQueue.main.async { self.web.evaluateJavaScript(s) } }
    private func json(_ o: Any) -> String { (try? JSONSerialization.data(withJSONObject: o, options: .fragmentsAllowed)).flatMap { String(data: $0, encoding: .utf8) } ?? "null" }
    private func answer(_ id: Int, _ o: [String: Any] = [:]) { js("window.learnReply(\(id),true,\(json(o)))") }
    private func refuse(_ id: Int, _ e: Error) {
        NSLog("ThistleLearn refused: %@", String(describing: e))
        js("window.learnReply(\(id),false,\(json((e as? Said)?.text ?? "That didn't work.")))")
    }

    func keep() { js("window.learnKeep&&window.learnKeep()") }

    private func place(_ name: String) throws -> URL {
        let d = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
        return d.appendingPathComponent(name)
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let b = m.body as? [String: Any], let id = b["id"] as? Int, let op = b["op"] as? String else { return }
        let a = b["args"] as? [String: Any] ?? [:], s = { (k: String) in a[k] as? String ?? "" }
        let off = { (f: @escaping () throws -> Void) in self.disk.async { do { try f() } catch { self.refuse(id, error) } } }
        switch op {
        case "get": off { let f = try self.place("progress.json"); self.answer(id, FileManager.default.fileExists(atPath: f.path) ? ["text": try String(contentsOf: f, encoding: .utf8)] : [:]) }
        case "put": off { try Data(s("text").utf8).write(to: self.place("progress.json"), options: .atomic); self.answer(id) }
        case "voice": answer(id, ["ready": speaker(s("lang")) != nil])
        case "speak":
            guard let v = speaker(s("lang")) else { return refuse(id, Said(text: "There is no voice for this language.")) }
            try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: .duckOthers) // heard with the silent switch on, too
            voice.stopSpeaking(at: .immediate)
            for l in a["lines"] as? [[String: Any]] ?? [] {
                let u = AVSpeechUtterance(string: l["text"] as? String ?? "")
                u.voice = v
                u.rate = AVSpeechUtteranceDefaultSpeechRate * Float(a["rate"] as? Double ?? 1)
                u.pitchMultiplier = [1, 0.8, 1.2, 0.9][(l["who"] as? Int ?? 0) & 3]
                u.postUtteranceDelay = 0.2
                voice.speak(u)
            }
            answer(id)
        case "hush": voice.stopSpeaking(at: .immediate); answer(id)
        case "copy": UIPasteboard.general.string = s("text"); answer(id)
        case "open": show(id, false, UIDocumentPickerViewController(forOpeningContentTypes: [.item], asCopy: true))
        case "save":
            do {
                let u = FileManager.default.temporaryDirectory.appendingPathComponent(s("name").replacingOccurrences(of: "/", with: " "))
                try Data(s("text").utf8).write(to: u)
                show(id, true, UIDocumentPickerViewController(forExporting: [u], asCopy: true))
            } catch { refuse(id, error) }
        case "remind": remind(id, s("time"))
        case "result":
            guard trying else { return refuse(id, Said(text: "no")) }
            off { try Data(s("text").utf8).write(to: FileManager.default.url(for: .documentDirectory, in: .userDomainMask, appropriateFor: nil, create: true).appendingPathComponent("result.txt")); self.answer(id) }
        default: refuse(id, Said(text: "This version can't do that."))
        }
    }

    private func speaker(_ lang: String) -> AVSpeechSynthesisVoice? {
        let l = AVSpeechSynthesisVoice.speechVoices().filter { $0.language == lang }
        return l.max { $0.quality.rawValue < $1.quality.rawValue } ?? AVSpeechSynthesisVoice(language: lang)
    }

    // ----------------------------------------------------------------------------------------------- reminder

    private func remind(_ id: Int, _ time: String) {
        let c = UNUserNotificationCenter.current(), t = time.split(separator: ":").compactMap { Int($0) }
        c.removePendingNotificationRequests(withIdentifiers: ["daily"])
        guard t.count == 2 else { return answer(id, ["on": false]) }
        c.requestAuthorization(options: [.alert, .sound]) { ok, _ in
            guard ok else { return self.answer(id, ["on": false]) }
            let n = UNMutableNotificationContent()
            n.title = "Time for your words"
            n.body = "A few minutes today keeps them fresh."
            n.sound = .default
            c.add(UNNotificationRequest(identifier: "daily", content: n, trigger: UNCalendarNotificationTrigger(dateMatching: DateComponents(hour: t[0], minute: t[1]), repeats: true))) { e in self.answer(id, ["on": e == nil]) }
        }
    }

    // -------------------------------------------------------------------------------------------------- files

    private func show(_ id: Int, _ saving: Bool, _ p: UIDocumentPickerViewController) {
        if let a = asking { answer(a.id) }
        asking = (id, saving)
        p.delegate = self
        present(p, animated: true)
    }

    func documentPickerWasCancelled(_ p: UIDocumentPickerViewController) { if let a = asking { asking = nil; answer(a.id) } }

    func documentPicker(_ p: UIDocumentPickerViewController, didPickDocumentsAt l: [URL]) {
        guard let a = asking else { return }
        asking = nil
        if a.saving { return answer(a.id, ["saved": true]) }
        guard let u = l.first else { return answer(a.id) }
        disk.async {
            do {
                if let n = try u.resourceValues(forKeys: [.fileSizeKey]).fileSize, n > 40 << 20 { throw Said(text: "That file is over 40 MB.") }
                let d = try Data(contentsOf: u)
                DispatchQueue.main.async {
                    self.count += 1
                    self.going[String(self.count)] = d
                    self.answer(a.id, ["name": u.lastPathComponent, "blob": "learn://app/blob/\(self.count)"])
                }
            } catch { self.refuse(a.id, error) }
        }
    }
}
