# ROAD ENGINEERING PRO — v9.5.0 ACCOUNTS + INTERLOCK EDITION

## What's new in 9.5.0

- **User accounts for everyone**: create account (email + password), sign in, sign in with an emailed code, forgot-password via code, change password/name, upload/restore data, and **delete account** from inside the app. See `SUPABASE_ACCOUNTS_AR.md` (requires your own Supabase project). Optional `requireAccount` in `app-config.json`.
- **Interlock paving module** (`الإنترلوك`): pieces, weight, bedding/joint sand, base layer, curbs, cost, duration, saved log + CSV export.
- **Extra engineering tools**: unit converter (incl. feddan/qirat/sahm), concrete mix, rebar weight, pipe flow (Manning), stopping sight distance, minimum curve radius, compaction & water control.
- Fixed `package.json` (it ended with a stray literal `\n` and was invalid JSON, which broke `npm install`).
- `npm test` runs unit tests for all new formulas.

---

**Created & Developed by Mostafa Daif**

A bilingual Arabic/English road-engineering application with a PWA/web build and a native Android wrapper powered by Capacitor 8. Google AdMob is integrated for the Android build.

## What's new in 9.1.0

- Email sign-in now uses a 6-digit code (OTP) instead of a magic link, so it works inside the Android app. See `SUPABASE_EMAIL_TEMPLATE_AR.md`.
- Supabase URL/key and the support email live in `app-config.json`; users no longer enter cloud settings. Release builds fail if they are empty.
- Supabase library is bundled locally (no CDN); works offline.
- `privacy-policy.html` and `app-ads.txt` are now published with GitHub Pages; the support email is injected into the policy at build time.
- PNG icons (192/512/maskable/Apple) and generated Android launcher icons (`@capacitor/assets`).
- Android `versionCode` now increases with each CI run (`scripts/configure-android-version.mjs`).
- Manual ad buttons and the AdSense field were removed; the banner loads automatically and users keep the "Ad privacy options" button (native app only).

## Included modules

- Road quantity calculators: asphalt, spray, volume, earthworks, pavement layers, concrete, curbs, and road marking.
- Survey/design helpers: gradients, crossfall, coordinate distance/bearing, and simple circular-curve elements.
- Equipment productivity and dump-truck fleet estimation.
- BOQ register/import/export, executed quantities, remaining quantities, and value summaries.
- Road Quantity Master PRO: cross-section points by chainage/offset, existing/design levels, cut/fill areas, Average End Area volumes, CSV import/export, and print/PDF reports.
- Cross-section area takeoff with swell/shrink assumptions and adjusted balance.
- Quality Control PRO: QA/QC test register, reference/specification field, status tracking, and NCR open/close log.
- Technical Office PRO: unit-rate analysis and simplified interim payment certificates from executed BOQ quantities.
- Project/task management, daily site reports, stock movements, equipment hours/fuel/maintenance, and engineering reference library.
- **Material Control PRO (new in v9.0):** planned-vs-actual consumption records, variance and variance percentage, local persistence, backup inclusion, and CSV export.
- Local JSON backup/restore, optional Supabase manual sync, dark theme, Arabic/English interface, and PWA offline caching.

## AdMob IDs configured

The Android bridge is configured with the IDs supplied by the owner:

| AdMob item | Configured ID |
|---|---|
| App ID | `ca-app-pub-8623220506637200~6023914379` |
| Banner | `ca-app-pub-8623220506637200/1383950882` |
| Interstitial | `ca-app-pub-8623220506637200/2178157806` |
| Rewarded | `ca-app-pub-8623220506637200/6907740300` |

`npm run build` compiles the bridge with your production IDs. The Android debug GitHub Actions workflow deliberately builds with Google demo ad-unit IDs to avoid accidental live-ad traffic during testing. For local debug builds, use `npm run build:admob:test && npm run build:web`; for a release candidate, use `npm run build` and `npm run android:prepare:release`. **Never click your own live ads.**

AdMob runs only in the native Android app. GitHub Pages/PWA does not render AdMob ads; use AdSense separately if you later monetize the website.

Before serving ads, configure and publish the appropriate privacy/consent messages in AdMob UMP, provide a privacy policy, and complete Google Play Data safety / ads declarations. Consent behavior depends on the UMP messages and regions configured in your AdMob account. An app ID and ad-unit IDs do not guarantee ad serving; account/app review, app-ads.txt requirements, policy status, network availability, and fill rate may affect delivery.

## GitHub Pages deployment

This repository includes `.github/workflows/pages.yml`.

1. Upload the **contents** of `ROAD_ENGINEERING_PRO` to the root of your GitHub repository (so `index.html`, `package.json`, and `.github/` are at repository root).
2. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build/deployment source.
3. Push to `main`; the workflow installs dependencies, runs `npm run build`, and publishes the generated `www/` directory.
4. Open the Pages URL over HTTPS. The PWA offline cache is activated after the first successful visit.

## Android build (Capacitor 8)

The repository contains the native Android build configuration workflow. The `android/` directory is generated from the pinned Capacitor packages during CI and is intentionally excluded from Git. This keeps the source repository clean while allowing reproducible Android builds.

### Debug APK (safe test ads)

A push to `main` or a manual run of **Actions → Build Android debug APK (Google test ads)** creates a debug APK using Google's demo AdMob App ID and demo ad-unit IDs. Download it from the workflow run's **Artifacts** section. This APK is for device testing only and is not a Play Store release.

### Signed release APK + AAB

The workflow **Actions → Build signed Android APK and AAB** produces both a signed release APK and a signed AAB. It requires a private upload keystore. Create it once on a trusted computer and keep a secure backup:

```bash
keytool -genkeypair -v -keystore road-upload-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias road-upload
```

Convert the keystore to Base64 and add these four values under **GitHub repository → Settings → Secrets and variables → Actions → New repository secret**:

- `ANDROID_KEYSTORE_BASE64` — Base64 content of `road-upload-key.jks` (Linux: `base64 -w 0 road-upload-key.jks`; PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes('road-upload-key.jks'))`).
- `ANDROID_KEYSTORE_PASSWORD` — keystore password.
- `ANDROID_KEY_ALIAS` — `road-upload` (or the alias you selected).
- `ANDROID_KEY_PASSWORD` — key password.

Never commit or share the keystore or passwords. Losing the upload key can complicate future app updates; keep at least two secure backups. After saving the secrets, run the release workflow manually. It uses your production AdMob IDs and uploads these artifacts:

- `app-release.apk` — installable signed Android package.
- `app-release.aab` — signed Android App Bundle for Google Play Console.

For local builds, install Android Studio and Android SDK, then run:

```bash
npm install
npm run build
npx cap add android        # first time only
npx cap sync android
node scripts/configure-android-admob.mjs
```

A local signed release additionally requires the four signing environment variables used by `scripts/configure-release-signing.mjs`. Android builds require the Android SDK and Java; Capacitor's Android project is managed through Android Studio. See the official [Capacitor Android guide](https://capacitorjs.com/docs/android) and [Android release signing guide](https://developer.android.com/studio/publish/preparing/).

## Supabase (optional)

Cloud sync is not active until you create your own Supabase project, execute `SUPABASE_SETUP.sql`, and enter the project URL plus public Publishable/anon key in Settings. Do not put a `service_role` or other secret key in this client app. Sync remains manual; restore replaces local data after confirmation.

## Important engineering limitations

- Road Quantity Master computes section areas from entered offsets and levels using piecewise-linear interpolation and trapezoidal integration; it is not a TIN surface model or a substitute for approved survey/design software. Accuracy depends on the entered points and section coverage.
- Cross-section and earthwork volumes use the stated Average End Area method unless otherwise shown. Swell/shrink are user assumptions, not default standards.
- Quality records do not define universal acceptance limits; enter the project's approved specification/reference and have results reviewed by the responsible engineer.
- Technical Office payment certificates are simplified. They do not automatically implement contract-specific advance recovery, retention, price adjustment, taxes, statutory deductions, or measurement rules.
- Material Control compares entered planned and actual quantities; use matching units, dates, project scopes, and measurement bases.
- CSV is Excel-compatible text, not native XLSX. Print dialogs can save reports as PDF.
- Results are engineering aids and must be checked against approved drawings, contract specifications, applicable codes, and site test results before execution or certification.

## Privacy and app-ads.txt

- `privacy-policy.html` still contains a support-email placeholder. Replace it with a real support address before publication; it is not safe to invent an owner contact address.
- `app-ads.txt` contains the publisher declaration for the provided publisher ID. Host it at the root of the developer website domain associated with the app store listing; a file in a GitHub repository alone does not prove Google can crawl the correct developer domain.
- Review AdMob and Google Play policy requirements for your exact distribution countries and app setup.

## Release metadata

- Product: ROAD ENGINEERING PRO
- Version: 9.1.0
- Developer: **Mostafa Daif**
- Platforms: Web/PWA + native Android (Capacitor 8)


## v9.3.0 AI + Ads update

See `AI_ADS_SETUP_AR.md` for activation. AI assistant uses an authenticated Supabase Edge Function; the OpenAI key remains server-side. Existing AdMob IDs and consent flow are retained, with an optional rewarded-ad action in Settings.
\n\n## v9.4.0 — AI grounded in the built-in library\nThe AI assistant retrieves up to five matching entries from the bundled engineering library, passes them to the authenticated Supabase Edge Function, and displays the source topic titles used. See `AI_ADS_SETUP_AR.md`.\n