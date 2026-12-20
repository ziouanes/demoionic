# Demo Ionic

A simple Ionic + Angular app (standalone components) with three pages:

- **Home**: buttons that open the other pages
- **Calculs**: a calculator (+, -, ×, ÷)
- **UI**: a showcase of Ionic components, plus a picture and a video from `src/assets`

This guide explains how to run the app on an Android phone or emulator using **Android Studio**.

---

## 1. What you need (install once)

| Tool | Version | Where to get it |
|---|---|---|
| Node.js | 22 or newer (LTS) | https://nodejs.org |
| Ionic CLI | latest | `npm install -g @ionic/cli` |
| Android Studio | latest | https://developer.android.com/studio |

After installing Android Studio, open it once and let it finish its setup. It downloads the **Android SDK** and comes with **Java 21**, which the build needs.

Check that Node is installed:

```bash
node -v
```

---

## 2. Install the project's packages (once)

Open a terminal in the project folder (`demoionic`) and run:

```bash
npm install
```

This downloads everything listed in `package.json` into the `node_modules` folder.

---

## 3. Build the app and copy it into the Android project

Run this **every time you change the code**:

```bash
ionic build
npx cap sync android
```

- `ionic build` compiles the Angular app into the `www/` folder.
- `npx cap sync android` copies `www/` into the `android/` folder, which is the real Android project.

> If you skip this step, the phone will still show the **old** version of the app.

---

## 4. Open the project in Android Studio

```bash
npx cap open android
```

Or, in Android Studio, choose **File → Open** and select the **`android`** folder (not the whole `demoionic` folder).

The first time, Android Studio runs a **Gradle sync**. This downloads build tools and can take a few minutes. Wait until the progress bar at the bottom of the window is finished.

---

## 5. Choose a device

### Option A: a real Android phone

1. On the phone, open **Settings → About phone** and tap **Build number** 7 times. This turns on Developer mode.
2. Open **Settings → Developer options** and turn on **USB debugging**.
3. Plug the phone into the computer with a USB cable.
4. On the phone, accept **"Allow USB debugging?"**.

### Option B: an emulator (a virtual phone on your computer)

1. In Android Studio, open **Device Manager** (the phone icon on the right side).
2. Click **+ → Create Virtual Device**, choose a phone (for example *Pixel 8*), then choose a system image and download it.
3. Click **Finish**.

---

## 6. Run the app

1. At the top of Android Studio, pick your phone or emulator in the device list.
2. Click the green **▶ Run** button (or press **Shift + F10**).

Android Studio builds the app, installs it on the device and opens it.

---

## 7. Live reload (optional, handy while coding)

The app on the phone can reload by itself every time you save a file:

```bash
ionic capacitor run android -l --external
```

The phone and the computer must be on the **same Wi-Fi**.

---

## 8. Make an APK file

To get an `.apk` file that you can send to someone:

- In Android Studio: **Build → Generate App Bundles or APKs → Generate APKs**.
- Or in a terminal, from the `android` folder: `.\gradlew assembleDebug`

The file is created here:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

This is a **debug** APK. It is fine for testing, but the Play Store needs a signed release build (**Build → Generate Signed App Bundle / APK**).

---

## Common errors

| Problem | How to fix it |
|---|---|
| The phone shows the old version of the app | Run `ionic build` and then `npx cap sync android`, then press **Run** again. |
| `The Angular CLI requires a minimum Node.js version` | Your Node is too old. Install the LTS version from nodejs.org, then run `npm install` again. |
| `ionic` is not recognized | Install the Ionic CLI with `npm install -g @ionic/cli`, then close and reopen the terminal. |
| `Unsupported Java` / `JAVA_HOME is set to an invalid directory` | Build from Android Studio, which brings its own Java. Or, in PowerShell: `$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"` |
| `SDK location not found` | Open the `android` folder in Android Studio once. It creates the `local.properties` file with the SDK path. |
| The phone is not in the device list | Check that USB debugging is on, accept the popup on the phone, or try another USB cable (some cables only charge). |
| White screen when the app opens | Run `ionic build` before `npx cap sync android`. The `www` folder must exist and be up to date. |
| A picture or video doesn't show | The path must start with `assets/` (for example `assets/logo.png`), and capital letters must match the file name exactly. |

---

## Running in the browser (fastest way to test)

```bash
ionic serve
```

Then open http://localhost:8100. The page reloads every time you save a file.
