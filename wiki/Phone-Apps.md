# Phone apps

The same workbook as on a computer, with your phone's own voice, files and notifications.

## Android (8 and later)

1. On your phone, open the [latest release](https://github.com/Edx-X11/Thistle-Learn/releases/latest) and tap the file ending in `-android.apk`.
2. Open it. Android asks whether your browser may install apps: allow it, go back, and choose **Install**.

Updates install over the old version, and your progress stays. If a release's notes say that the signing key changed, save your progress first (**Plan, Save it as a file**), because the old app has to be removed.

## iPhone and iPad (iOS 15 and later)

Apple only installs apps from outside its store with your own Apple ID. [AltStore](https://altstore.io/) and [Sideloadly](https://sideloadly.io/) do that from a computer:

1. Download the file ending in `-ios-unsigned.ipa`.
2. Open it with AltStore or Sideloadly, and follow their steps.

With a free Apple ID the app has to be refreshed every seven days. AltStore can do that by itself while your computer is on the same Wi-Fi. If that's too much trouble, the [web version](https://edx-x11.github.io/Thistle-Learn/app/) on your home screen does nearly everything the app does.

## Coming from the web version

There: **Plan, Copy my progress**. In the app: **Plan**, paste it under **Progress code**, **Load it**.

## The daily reminder

**Plan, Daily reminder:** pick a time and press **Remind me**. Your phone asks whether the app may send notifications. Android may show it some minutes late to save power.

## No German voice?

Android: **Settings**, search for **Text-to-speech**, and install German. iPhone: **Settings, Accessibility, Spoken Content, Voices, German**. Then close the app and open it again.

## For the person who makes the releases

Android only installs an update if it was signed with the same key as the version before. Do this once, before the first release with an app:

1. Make up a password of at least 20 characters, and keep it in your password manager.
2. On GitHub: **Settings, Secrets and variables, Actions, New repository secret**. Name it `ANDROID_KEY_PASSWORD`, and paste the password.

The release makes the key and keeps it in `packaging/android-key.enc`, locked with that password. Without the secret each release gets a throwaway key, and people have to remove the old app, and with it their progress, before every update.
