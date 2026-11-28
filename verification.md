# Verification

Verified on 2026-11-28. PASS means dependencies installed, the app started, and
the checks below succeeded. These are local development checks, not deployment
or production validation. Windows was not tested.

| Starter | Environment | Build / configuration checks | Runtime result |
|---|---|---|---|
| Express + TypeScript | macOS, Node 24.11.0 | `npm ci`, TypeScript build, development watcher | PASS: 3 HTTP checks |
| Express + GraphQL | macOS, Node 24.11.0 | `npm ci`, TypeScript build, development watcher | PASS: 6 HTTP checks |
| Spring Boot 4.2.0 | Docker, Java 21, Maven 3.9 | `mvn -B package` | PASS: runnable JAR, 3 HTTP checks |
| FastAPI 0.165.0 | macOS, Python 3.12.3 | requirements installed; Uvicorn 0.54.0 | PASS: 5 HTTP checks |
| Django 5.2.19 | macOS, Python 3.12.3 | `manage.py check`, `manage.py migrate --noinput` | PASS: 3 HTTP checks |
| Laravel 13.44.1 | Docker, PHP 8.5.13, Composer 2 | install, key generation, platform check, route listing | PASS: 3 HTTP checks |
| Symfony 7.4 | Docker, PHP 8.5.13, Composer 2 | install, platform check, `lint:container`, route listing | PASS: 3 HTTP checks |
| Tokio 1.54.1 | macOS, Rust 1.95.0 | locked release build, formatting, Clippy with warnings denied | PASS: greeting, timer task, Ctrl+C exit 0 |
| Gin 1.12.0 | Docker, Go 1.25 | `go mod tidy`, `go vet ./...`, `go build -o bin/server .` | PASS: 3 HTTP checks |
| .NET console | Docker, .NET 10 SDK | Release build and publish | PASS: default greeting, name argument, published executable |
| ASP.NET Core | Docker, .NET 10 SDK | Release build and publish | PASS: 3 HTTP checks |
| Rails 8.1.4.1 | Docker, Ruby 3.4.13 | `bundle install`, `bundle check`, `rails zeitwerk:check`, routes | PASS: 3 HTTP checks |
| React 19.3.1 + Zustand 5.1.0 | macOS, Node 24.11.0, Chrome | `npm ci`, `npm run build` | PASS: development and static production browser checks |
| Angular 22.3.0 + NgRx 22.0.1 | macOS, Node 24.22.3, Chrome | `npm ci`, `npm run build` | PASS: development and static production browser checks |
| Vue 3.5.46 + Pinia 4.1.0 | macOS, Node 24.11.0, Chrome | `npm ci`, `npm run build` | PASS: development and static production browser checks |
| OpenFL 9.5.2 + Lime 8.3.2 | macOS, Haxe 4.3.7, Chrome | `haxelib run lime build html5` | PASS: compiled app renders; Increase changes the counter and Reset restores it |
| React Native 0.88.1 + Expo 58.1.0 | macOS, Node 24.11.0, Chrome, Android SDK, JDK 25 | TypeScript, `expo install --check`, web export, Android/iOS Hermes bundles, ARM64 Android debug APK | PASS: static web counter interactions at desktop and mobile widths; native Android compilation |
| Flutter 3.50.1 / Dart 3.14.0 | macOS, Chrome, Android SDK, JDK 25 | `flutter analyze`, `flutter test`, `flutter build web`, `flutter build apk --debug` | PASS: widget test, production web interactions, Android debug APK compilation |
| Kotlin Multiplatform 2.4.21 | macOS, JDK 25.0.4, Gradle 9.7.0 | `./gradlew build`, shared tests on JVM and Node.js | PASS: 2 tests per target; both console entry points print the greeting and platform |
| Kotlin 2.4.20 + Quarkus 4.0.1 | macOS, JDK 25.0.4, Maven wrapper 3.9.16 | `./mvnw verify` | PASS: 3 Quarkus tests; 3 HTTP smoke checks each in development mode and with the packaged runner JAR |

The HTTP checks use [scripts/smoke.py](scripts/smoke.py): exact JSON for `/` and
`/health`, plus a 404 for an unknown route. GraphQL additionally checks the
default greeting, a variable-based query, and rejection of an unknown field.
FastAPI additionally checks `/docs` and the OpenAPI schema. The original twelve
starters passed **35 HTTP checks across 10 web apps**, plus the two console applications.
The nine Node HTTP checks also passed with the TypeScript development watchers.

The three frontend apps each passed [scripts/frontend-smoke.mjs](scripts/frontend-smoke.mjs)
against both their development server and their compiled static files: **six
passing browser scenarios**. Each scenario checks initial state, increment,
decrement (including negative values), reset, the derived double count, Enter and
Space keyboard activation, state reset after reload, and a 375px-wide mobile
layout. No browser console errors or uncaught exceptions occurred. Testing used
Playwright 1.65.1 with installed Google Chrome; other browsers were not tested.

The new frontend lockfiles were checked with fresh `npm ci` installs and builds.
All three final installations reported zero npm audit vulnerabilities. Angular
requires Node 24.15+ (24.x) or 26+; its verification used a temporary Node 24.22.3
runtime without changing the machine's installed Node version.

The existing Laravel and Django starters were also rechecked in isolated source
copies for this addition. Laravel passed a fresh locked Composer install, key
generation, platform and route checks. Django passed dependency and configuration
checks and migrations into a fresh SQLite database. Both passed the three HTTP
checks again. They remain the canonical starters in folders 6 and 5.

Both Composer manifests validate. Composer reports an optional warning because
no project license has been chosen. PHP dependency resolution is constrained to
PHP 8.3 for Laravel and PHP 8.2 for Symfony; execution was tested on PHP 8.5.
Other minimum runtime versions in the READMEs were not separately tested.

Dependency locks are included for npm, Composer, Cargo, Go, and Bundler. Python's
direct dependencies are pinned in each `requirements.txt`. Build products,
downloaded dependencies, local databases, and generated secrets are excluded
from the starter source. All temporary test servers and containers were stopped.

The OpenFL, React Native, and Flutter production web builds also passed local
Chrome checks. OpenFL was checked by comparing rendered pixels before Increase
and after Reset. React Native and Flutter were checked through their visible
text and buttons, including negative values, reset, and a 375px mobile viewport.
No application exceptions occurred. Missing browser favicon requests were
excluded from application-error checks. These are browser checks, not physical
touch or native-device validation.

React Native passed `npx expo install --check` and
`npx expo export --platform android --platform ios --output-dir dist-native`.
A fresh source copy passed `npm ci` and `npm run build` using only its checked-in
manifest and lockfile.
An isolated copy also passed `npx expo prebuild --platform android --no-install`
and `./gradlew assembleDebug -PreactNativeArchitectures=arm64-v8a` from its generated
`android/` folder. This used Gradle 9.4.1, Android compile SDK 37, Build Tools 37,
and NDK 27.1.12297006. Missing SDK components were installed under the already
accepted Android SDK licenses. The ARM64 debug APK was compiled but not installed
on a device; other Android architectures were not separately compiled.
Its current lockfile reports **3 moderate npm audit findings**, all arising from
`minimatch` through Expo's fingerprint tooling (GHSA-g3hv-75wg-m249). The compatible
Expo dependencies were retained; no forced downgrade or major-version override
was applied.

Flutter's generated Android project compiled a debug APK using Android SDK 36,
NDK 28.2.13676358, and CMake 3.22.1. The build installed those missing components
into the existing Android SDK after finding their licenses already accepted.
The APK was not installed on a device or emulator. iOS native compilation and
runtime were not tested because Xcode is not installed. OpenFL native targets
and Kotlin Multiplatform Android/iOS targets were not tested; the latter are not
configured in this minimal JVM/JavaScript starter.

Gradle and Maven wrapper downloads have SHA-256 checksums. Flutter packages are
locked in `pubspec.lock`; Kotlin's Node test dependencies are in
`kotlin-js-store/yarn.lock`. Build tools and caches used for this addition were
kept outside the repository, except ignored local build output during testing.
Kotlin Multiplatform also passed `./gradlew build runJvm jsNodeProductionRun`
as one invocation; its Gradle-managed Node runtime was 24.16.0.

## Unit test additions

Verified on 2026-11-28: all 20 starters have passing test examples. One unit test
was added to each of the 18 starters that lacked one. Flutter's existing widget
test, Kotlin Multiplatform's two shared unit tests, and Quarkus's three HTTP
tests were preserved. Test commands are listed in each `readme.md` and in the
root README. Install the starter's dependencies before running its tests.

| Starter | Runner | Result |
|---|---|---|
| Express + TypeScript | Node test runner through tsx | PASS: 1 unit test |
| Express + GraphQL | Node test runner through tsx | PASS: 1 resolver unit test |
| Spring Boot | JUnit via Maven | PASS: 1 controller unit test |
| FastAPI | Python unittest | PASS: 1 async handler unit test |
| Django | Django SimpleTestCase | PASS: 1 view unit test, no database |
| Laravel | PHPUnit 12.5 | PASS: 1 controller unit test |
| Symfony | PHPUnit 11.5 | PASS: 1 controller unit test |
| Tokio | Cargo / Tokio test runtime | PASS: 1 timer unit test with virtual time |
| Gin | Go testing | PASS: 1 handler unit test |
| .NET console | xUnit | PASS: 1 greeting unit test |
| ASP.NET Core | xUnit | PASS: 1 endpoint unit test |
| Rails | Minitest | PASS: 1 controller unit test |
| React + Zustand | Node test runner | PASS: 1 store unit test |
| Angular + NgRx | Node test runner | PASS: 1 reducer unit test |
| Vue + Pinia | Node test runner | PASS: 1 store unit test |
| OpenFL | Haxe interpreter | PASS: 1 counter unit test |
| React Native | Node test runner | PASS: 1 counter reducer unit test |
| Flutter | flutter_test | PASS: 1 existing widget test |
| Kotlin Multiplatform | kotlin.test / Gradle | PASS: 2 existing tests on each of JVM and Node.js |
| Kotlin + Quarkus | JUnit / Maven | PASS: 1 new unit test plus 3 existing HTTP tests |

This totals **26 passing test executions**, including both Kotlin Multiplatform
targets and the three retained Quarkus HTTP tests. The new unit tests do not
require a running server, external database, browser, or mobile emulator.
Test runs used the environments above, except Spring Boot's unit test used
local JDK 25.0.4 and Maven 3.9.12. The Composer lock updates add development
dependencies without changing existing runtime package versions.

The modified Express apps, Angular app, OpenFL app, and React Native app also
passed their builds. The C# test runs compiled both applications. OpenFL and
React Native additionally passed local Chrome counter-interaction checks after
their state logic was extracted for testing. Native mobile builds were not
repeated for this test addition.
