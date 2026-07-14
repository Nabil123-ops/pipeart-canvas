# Android App Bundle (AAB) — Pipeart · Pipes by Fady

Package ID: **`com.pipeartbyfadi.shop`**
Version: **2.0.0** (versionCode `2`)

This app ships as a Trusted Web Activity (TWA) that wraps the Pipeart PWA
inside a native Android shell. That gives you a real **`.aab`** file you can
upload to the Google Play Console — with the exact splash screen, icons,
package name, and version already configured.

> Why not commit the `.aab` directly to the repo? A valid AAB has to be
> compiled by the Android SDK and **signed with your private keystore**.
> Committing an unsigned or shared-key AAB to source would either be rejected
> by Play or leak your signing identity — both are bad. The steps below
> produce the AAB deterministically on your machine or in CI from the config
> that IS in the repo (`android/twa-manifest.json`, `public/site.webmanifest`).

---

## Prerequisites (one-time)

- Node.js 18+
- Java JDK 17 (Bubblewrap uses `jarsigner`)
- Android command-line tools (Bubblewrap will fetch what it needs)

```bash
npm install -g @bubblewrap/cli
```

## Step 1 — Deploy the PWA

The TWA needs your PWA to be live on HTTPS at `https://pipeart.shop`. Deploy
this project to Vercel (the repo already has `vercel.json`). Once
`https://pipeart.shop/site.webmanifest` loads, continue.

## Step 2 — Initialize the Android project

From the repo root:

```bash
cd android
bubblewrap init --manifest="./twa-manifest.json"
```

Bubblewrap reads `twa-manifest.json` (already configured with package
`com.pipeartbyfadi.shop`, version `2.0.0`, splash color `#000000`, Pipeart
launcher name, and Shop/Cart/Contact shortcuts) and scaffolds a Gradle
project next to it. On first run it will offer to create your signing
keystore — accept and **back up the keystore + passwords**; you'll need the
same keystore for every future update.

## Step 3 — Build the AAB

```bash
bubblewrap build
```

This produces two files inside `android/`:

- `app-release-bundle.aab` — upload this to Google Play
- `app-release-signed.apk` — sideload / test build

Bubblewrap signs both with the keystore from Step 2.

## Step 4 — Digital Asset Links (skip the browser URL bar)

After you upload the AAB to Play Console once, copy the SHA-256 fingerprint
Play shows you and publish it at:

```
https://pipeart.shop/.well-known/assetlinks.json
```

Bubblewrap generates a template file for you (`assetlinks.json`) — copy it
into `public/.well-known/` in this repo and redeploy. Without it, Chrome
falls back to a Custom Tab with a URL bar instead of the native TWA shell.

## Step 5 — Upload

Open the Play Console → **Production** → **Create new release** → upload
`app-release-bundle.aab`. Fill in listing, screenshots, and content rating.

---

## Updating the app later

Bump `appVersionCode` (integer, must increase) and `appVersionName` in
`android/twa-manifest.json`, then:

```bash
cd android
bubblewrap update
bubblewrap build
```

Upload the new `app-release-bundle.aab`. Because it's signed with the same
keystore, Play treats it as an update.

---

## What's already in the repo

- `android/twa-manifest.json` — TWA config, package name, version, splash color, shortcuts
- `public/site.webmanifest` — PWA manifest (id, name, icons, shortcuts, v2.0.0)
- Splash screen + cinematic image viewer + native-app polish in the web app
- `vercel.json` — deploy target for the PWA host
