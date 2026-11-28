# Flutter

Requires [Flutter 3.50.1+](https://docs.flutter.dev/install) (Dart 3.14+) and
Chrome for the quickest local run. Android, iOS, and web project files are included.
Run these commands from this folder:

```sh
flutter pub get
flutter run -d chrome
```

`lib/main.dart` contains a single counter screen, using `StatefulWidget` and
`setState`. Increase, Decrease, and Reset update the displayed count. State is
in memory; hot reload preserves it, while hot restart resets it. No backend or
external service is required. Material widgets come from `material_ui`, as in
Flutter 3.50's standard template.

```sh
flutter analyze
flutter test
flutter build web
```

The web build is in `build/web/`. Serve it, for example, with
`python3 -m http.server 8080 --directory build/web`, then open http://localhost:8080/.
`test/widget_test.dart` checks the button interactions. Keep `pubspec.lock` to
reproduce the package versions.

For mobile, install Android Studio/Android SDK or Xcode on macOS for iOS. Run
`flutter doctor` to check the setup and `flutter devices` to list available devices,
then `flutter run -d <device-id>`. Build an Android debug APK with
`flutter build apk --debug`; build for an iOS simulator with
`flutter build ios --simulator`. iOS device builds also need signing configuration.

Change the example app identifiers in `android/app/build.gradle.kts` and the iOS
Runner project before distributing your app. Generated SDK paths and build output
are ignored. The checked-in platform wrappers are source; keep them when copying.
Stop a running app with `q` or Ctrl+C.

## Tests

The existing single widget test in `test/widget_test.dart` checks the counter buttons. It runs without a device or browser.

```sh
flutter test
```
