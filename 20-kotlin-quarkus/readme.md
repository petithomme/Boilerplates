# Kotlin + Quarkus

Requires JDK 21+ with `JAVA_HOME` set. Uses Quarkus 4.0.1, Kotlin 2.4.20,
and the included Maven wrapper; no global Maven installation is needed.
Run from this folder (Windows: use `mvnw.cmd`):

```sh
./mvnw quarkus:dev
```

Open http://localhost:8080/ for `{"message":"Hello, world!"}`.
http://localhost:8080/health returns `{"status":"ok"}`. This is a simple app
liveness endpoint. The app has no database or external services.

`src/main/kotlin/com/example/GreetingResource.kt` defines both JSON routes.
Quarkus REST and Jackson handle HTTP and JSON. `application.properties` holds
the local host and port. Development mode reloads code changes; stop with Ctrl+C.

Test, package, and run the built application:

```sh
./mvnw verify
java -jar target/quarkus-app/quarkus-run.jar
```

Keep the whole `target/quarkus-app/` folder together when copying the built app;
the runner JAR loads dependencies from its sibling directories. Three HTTP tests
start Quarkus and check the greeting, health, and an unknown route; one additional
unit test checks the greeting resource directly.

Use `QUARKUS_HTTP_PORT=8081 ./mvnw quarkus:dev` to change the port. The server
binds to loopback by default; set `QUARKUS_HTTP_HOST=0.0.0.0` when appropriate
for a container or remote access. The first build downloads Maven and dependencies.
[Quarkus Kotlin guide](https://quarkus.io/guides/kotlin).

## Tests

The single plain JUnit test calls `GreetingResource` directly without starting Quarkus. Run `./mvnw test` for this test plus the three existing HTTP tests.

```sh
./mvnw -Dtest=GreetingResourceUnitTest test
```
