# Kotlin Multiplatform

Requires JDK 21+ with `JAVA_HOME` set. Kotlin 2.4.21 and the included Gradle 9.7.0
wrapper build two console targets: JVM and JavaScript on Node.js. Gradle downloads
its own Node runtime; a global Node installation is not required.

Run these commands from this folder (Windows: use `gradlew.bat`):

```sh
./gradlew runJvm
./gradlew jsNodeProductionRun
```

Both print `Hello, world!` and the platform name.
`src/commonMain/` contains the shared greeting function. `src/jvmMain/` and
`src/jsMain/` contain small platform entry points. Edit the shared code once and
both targets use it.

```sh
./gradlew build
./gradlew allTests
```

The build compiles both platforms and runs the shared tests on each. Outputs
and test reports are under `build/`. `kotlin-js-store/` contains the JavaScript
dependency lockfile and should be kept in version control. The first run needs
internet access for Gradle, Kotlin, Node, and test dependencies.

This is a shared-code foundation with no UI. Android/iOS targets and mobile
app shells can be added when needed; they are not configured in this starter.
[Kotlin Multiplatform](https://kotlinlang.org/docs/multiplatform/get-started.html).

## Tests

The existing two unit tests in `src/commonTest/` check default and named greetings on both JVM and JavaScript (four test executions).

```sh
./gradlew allTests
```
