# Torn Apart - Capacitor Android project

Wraps the game (www/index.html) in a native Android shell: fullscreen, landscape, screen kept on, touch controls and controller support.

## Build locally (needs Node 18+, JDK 17, Android SDK with ANDROID_HOME set)
    npm run setup      # installs Capacitor, creates android/, sets landscape + immersive mode
    npm run apk        # -> android/app/build/outputs/apk/debug/app-debug.apk
    adb install -r android/app/build/outputs/apk/debug/app-debug.apk
Or open the android/ folder in Android Studio and press Run.

## Build with no local setup
Push this folder to a GitHub repo; Actions > "Build APK" > Run workflow; download the `torn-apart-apk` artifact.

## Notes
- The first launch needs internet: Three.js, PeerJS and the font load from CDNs, then the service worker caches them for offline play.
- Debug APKs are signed with a debug key (fine for sideloading). For Play Store: `npm run apk:release`, then sign with your own keystore.
- To update the game: replace www/index.html (keep the head tags), bump VERSION in www/sw.js, run `npm run sync`.
- Controllers: Android passes Bluetooth/USB pads to the WebView's Gamepad API.
