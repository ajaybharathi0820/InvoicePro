# Local Android Build Instructions

## Prerequisites Setup

1. **Install Android Studio**
   - Download from: https://developer.android.com/studio
   - Install with default settings
   - Complete the setup wizard

2. **Set Environment Variables**
   - ANDROID_HOME = C:\Users\%USERNAME%\AppData\Local\Android\Sdk
   - ANDROID_SDK_ROOT = C:\Users\%USERNAME%\AppData\Local\Android\Sdk
   - Add to PATH: %ANDROID_HOME%\platform-tools, %ANDROID_HOME%\tools

3. **Install SDK Components**
   - Open Android Studio
   - Go to Tools > SDK Manager
   - Install Android SDK Platform 34
   - Install Android SDK Build-Tools

## Build Commands (Run after setup)

1. **Generate native code:**
   ```
   npx expo prebuild --platform android
   ```

2. **Build release APK:**
   ```
   npx expo run:android --variant release
   ```

3. **Alternative Gradle build:**
   ```
   cd android
   ./gradlew assembleRelease
   ```

## APK Location
After successful build, the APK will be located at:
`android/app/build/outputs/apk/release/app-release.apk`

## Alternative: Use Expo Development Build
If local build fails, you can also try:
```
npx expo install expo-dev-client
npx expo run:android
```
