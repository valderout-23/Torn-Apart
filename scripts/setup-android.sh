#!/usr/bin/env bash
# One-time: create the android/ project and make it fullscreen + landscape.
set -e
npm install
[ -d android ] || npx cap add android
M=android/app/src/main/AndroidManifest.xml
grep -q screenOrientation "$M" || sed -i 's|<activity|<activity android:screenOrientation="sensorLandscape" android:configChanges="orientation\|keyboardHidden\|keyboard\|screenSize\|locale\|smallestScreenSize\|screenLayout\|uiMode\|navigation"|' "$M"
# immersive fullscreen + keep screen on, applied in MainActivity
J=$(find android/app/src/main/java -name MainActivity.java)
if ! grep -q SYSTEM_UI "$J"; then
cat > "$J" <<JAVA
package com.tornapart.game;

import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); // SYSTEM_UI
        hide();
    }
    @Override
    public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hide(); }
    private void hide() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
}
JAVA
fi
npx cap sync android
echo "Done. Build with: npm run apk   (APK: android/app/build/outputs/apk/debug/app-debug.apk)"
