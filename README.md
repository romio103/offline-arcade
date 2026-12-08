# Offline Arcade – Android app

100 offline games. Each game has Easy / Medium / Hard levels.
The app needs **no internet permission**: every game is bundled inside it.

## Option A – Build the APK in the cloud with GitHub (no computer needed)

1. Create a free account at github.com and tap **New repository** (any name, e.g. `offline-arcade`).
2. On the new repository page choose **uploading an existing file**, and upload **all files and folders
   from this zip** (keep the folder structure – including the hidden `.github` folder).
   *Tip: on a phone it's easier to use the GitHub website in "Desktop site" mode.*
   If the hidden `.github` folder won't upload, open **Actions → set up a workflow yourself**,
   name it `build-apk.yml`, paste in the contents of `.github/workflows/build-apk.yml`, and commit.
3. Open the **Actions** tab. A job called **Build APK** starts by itself (about 3–5 minutes).
   If it doesn't, tap **Build APK → Run workflow**.
4. When it shows a green tick, open the run and download **OfflineArcade-apk** at the bottom.
5. Unzip it on your phone and tap the `.apk` file. Allow **Install unknown apps** when Android asks.

## Option B – Android Studio (on a computer)

1. Install Android Studio and choose **File → Open**, then pick this folder.
2. Wait for Gradle sync, then **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
3. The APK is in `app/build/outputs/apk/`. Copy it to your phone and tap it to install.

## Updating the games

All the games live in one file: `app/src/main/assets/index.html`.
Replace that file with a newer version, bump `versionCode` in `app/build.gradle`, and build again.
Installing the new APK over the old one keeps your best scores.

## Notes

- The APK is signed with a debug key so it installs right away. For Google Play you would need your own release key.
- Min Android version: 5.0 (API 21).

## Two phones (Play with a friend)

1. Both phones: turn on **airplane mode**, then turn **Wi-Fi** back on.
2. On the Android phone with the app: **Play with a friend → Host a game**. Allow the permission it asks for.
3. The other phone scans **QR code 1** with its camera to join the private Wi-Fi.
4. **iPhone:** scan **QR code 2** – the games open in Safari. **Android with the app:** tap **Join a friend → Connect**.
5. The host picks one of the 10 two-player games.

Up to 8 phones can join. With 3 or more, everyone can play the group games (Dots & Boxes, Snakes & Ladders, Pig Dice, Crazy Eights, Math Race, Trivia Race), or the host picks an opponent for a 2-player game.

The host must be an Android phone with the app. If the app can't create its own Wi-Fi, turn on the
phone's hotspot (or join any shared Wi-Fi) and tap “Use my current Wi-Fi / hotspot instead”.

## iPhone, iPad and Mac

Open **https://romio103.github.io/offline-arcade/** in **Safari**, tap the **Share** button, then **Add to Home Screen**.
It gets its own icon, opens full-screen, and works offline after the first visit.
