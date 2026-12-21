# Nora — Android APK

[Español](android-apk.es.md) · [README](../README.md)

## Internal distribution with EAS

For internal distribution, link the project to EAS and run `npx eas-cli build --platform android --profile preview`. EAS manages Android signing. Keep the `dev.matiasgaleano.nora` package and the same signing key across updates, and increase `android.versionCode` for each distributed version.

## Local build

For a local test build, use Node 24, JDK 21 and an Android SDK with API 36, Build Tools 36.0.0, NDK 27.1.12297006 and 27.0.12077973, and CMake 3.22.1. Nora builds SQLite from source to include its native library for both APK architectures. Set `JAVA_HOME` and `ANDROID_HOME`, then run:

```bash
npm ci
npx expo prebuild --platform android
cd android
./gradlew :app:assembleRelease -PreactNativeArchitectures=arm64-v8a,x86_64
adb install -r app/build/outputs/apk/release/app-release.apk
```

In PowerShell, use `.\gradlew.bat :app:assembleRelease '-PreactNativeArchitectures=arm64-v8a,x86_64'`. The local APK uses the generated Expo project's test signing key. For distribution, use the `preview` profile or sign the APK with a private key you can retain for updates. The APK contains Nora's code and assets and runs independently of Metro and Expo Go.

Use `jar tf app/build/outputs/apk/release/app-release.apk` to verify that it includes `lib/arm64-v8a/libexpo-sqlite.so` and `lib/x86_64/libexpo-sqlite.so`.

## First use

1. Install the APK and open **Mi negocio** from Home to save your name, optional contact information and logo.
2. Add a customer and their addresses. In **Presupuestos**, add materials and labor, review the draft and share the PDF. Change the estimate status manually.
3. In **Agenda**, save a future visit and grant notification permission to receive reminders.
4. Before changing phones, uninstalling or changing signing keys, select **Copia de seguridad → Guardar copia**, choose a folder and keep the JSON file outside Nora. You can also use **Compartir copia** to share it. Expo Go uses its own storage. To transfer that data, export a backup from Expo Go and open it in the installed app.
5. To recover your data, open **Copia de seguridad → Elegir archivo**, select the JSON file and check its summary before confirming. Restoring replaces the records on this phone.
