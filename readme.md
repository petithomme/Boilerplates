# Boilerplates

Twenty independent, minimal project starters. Copy one folder into your new
project, enter it, and follow its `readme.md`. Each folder includes its own
configuration and ignore rules; none depends on another starter.

| # | Starter | Requirements | Default URL |
|---|---|---|---|
| 1 | [Node.js + TypeScript + Express](01-node-express/readme.md) | Node.js 22+, npm | localhost:3000 |
| 2 | [Express + TypeScript + GraphQL](02-node-express-graphql/readme.md) | Node.js 22+, npm | localhost:3000/graphql |
| 3 | [Java + Spring Boot](03-java-spring-boot/readme.md) | JDK 21+, Maven 3.6.3+ | localhost:8080 |
| 4 | [Python + FastAPI](04-python-fastapi/readme.md) | Python 3.12+ | localhost:8000 |
| 5 | [Python + Django](05-python-django/readme.md) | Python 3.12+ | localhost:8000 |
| 6 | [PHP + Laravel](06-php-laravel/readme.md) | PHP 8.3+, Composer 2 | localhost:8000 |
| 7 | [PHP + Symfony](07-php-symfony/readme.md) | PHP 8.2+, Composer 2 | localhost:8000 |
| 8 | [Rust + Tokio](08-rust-tokio/readme.md) | Rust 1.85+, Cargo | Console |
| 9 | [Go + Gin](09-go-gin/readme.md) | Go 1.25+ | localhost:8080 |
| 10 | [C# + .NET](10-csharp-dotnet/readme.md) | .NET 10 SDK | Console |
| 11 | [C# + ASP.NET Core](11-csharp-aspnet/readme.md) | .NET 10 SDK | localhost:5000 |
| 12 | [Ruby on Rails](12-ruby-rails/readme.md) | Ruby 3.4+, Bundler 2.6+ | localhost:3000 |
| 13 | [React + Zustand](13-react-zustand/readme.md) | Node.js 24+, npm | localhost:5173 |
| 14 | [Angular + NgRx](14-angular-ngrx/readme.md) | Node.js 24.15+ (24.x) or 26+, npm | localhost:4200 |
| 15 | [Vue + Pinia](15-vue-pinia/readme.md) | Node.js 24+, npm | localhost:5173 |
| 16 | [Haxe + OpenFL](16-openfl/readme.md) | Haxe 4.3.7+, Neko, Haxelib | Browser (HTML5) |
| 17 | [React Native + Expo](17-react-native/readme.md) | Node.js 24.3+ (24.x) or 26+, npm | Expo Go / localhost:8081 |
| 18 | [Flutter](18-flutter/readme.md) | Flutter 3.50.1+ (Dart 3.14+) | Chrome / Android / iOS |
| 19 | [Kotlin Multiplatform](19-kotlin-multiplatform/readme.md) | JDK 21+; Gradle wrapper included | JVM and Node.js consoles |
| 20 | [Kotlin + Quarkus](20-kotlin-quarkus/readme.md) | JDK 21+; Maven wrapper included | localhost:8080 |

Every backend web app serves `GET /` with `{"message":"Hello, world!"}` and `GET /health`
with `{"status":"ok"}`. The GraphQL starter also exposes a `hello` query; FastAPI
provides interactive docs at `/docs`. Django uses a local SQLite database;
none of the starters needs an external database service.

The three frontend apps demonstrate shared counter state, actions, and a derived
double value. They run independently of the backend starters and build into
static files. Laravel and Django are already available in folders 6 and 5.

OpenFL, React Native, and Flutter provide small counter screens. OpenFL targets
HTML5 by default; React Native uses Expo, and Flutter includes Android, iOS, and
web project files. Native mobile builds need their platform SDKs. Kotlin
Multiplatform shares a greeting between JVM and JavaScript console apps; it has
no mobile UI or Android/iOS targets. Quarkus is a Kotlin JSON backend.

Install the required language tools first; the first dependency installation
needs internet access. Run one starter at a time, or change its port as explained
in its README. Commands assume a POSIX shell unless Windows alternatives are shown.
These are local development defaults, with no authentication or application-specific
features. Set private secrets and deployment settings when building your project.

Copy only source/configuration files, including dotfiles and lockfiles. Exclude
generated `node_modules`, `.venv`, `vendor`, `target`, `bin`/`obj` build output,
`.bundle`, and local secrets. Keep the source `bin/rails` and `bin/console` scripts.
Also exclude `Export`, `.dart_tool`, `.gradle`, `.kotlin`, `.expo`, and generated
`build` directories. Keep the Gradle/Maven wrapper scripts, wrapper JARs,
Flutter platform projects, and package lockfiles.

See [verification.md](verification.md) for build commands, runtime checks, and
platforms that were not tested. A browser check does not verify an iOS or Android
device build.
To check a running backend starter from this repository root:

```sh
python3 scripts/smoke.py http://localhost:3000
```

Use its actual port. Add `--graphql` for the GraphQL starter or `--fastapi` for
FastAPI to check their additional endpoints. The script only needs Python's
standard library and is optional; copied starters do not depend on it.

Optional browser check for a running frontend:

```sh
npm ci --prefix scripts
npm exec --prefix scripts -- playwright install chromium
node scripts/frontend-smoke.mjs http://localhost:5173
```

Use port 4200 for Angular. To use an installed Google Chrome instead of downloading
Chromium, skip the browser install and set `BROWSER_CHANNEL=chrome` for the last
command. This helper checks counter actions, derived values, keyboard controls,
reload behavior, and mobile layout. It is not a dependency of the starters.

## Tests

Each starter includes a small unit or widget test example. Install its dependencies
as described in its README, then run the command below from that starter’s folder.
Existing Flutter and Kotlin tests are retained.

| Starter folder | Test command |
|---|---|
| `01-node-express` | `npm test` |
| `02-node-express-graphql` | `npm test` |
| `03-java-spring-boot` | `mvn test` |
| `04-python-fastapi` | `python -m unittest discover -s tests -v` |
| `05-python-django` | `python manage.py test` |
| `06-php-laravel` | `composer test` |
| `07-php-symfony` | `composer test` |
| `08-rust-tokio` | `cargo test --locked` |
| `09-go-gin` | `go test ./...` |
| `10-csharp-dotnet` | `dotnet test tests/Starter.Tests.csproj` |
| `11-csharp-aspnet` | `dotnet test tests/Starter.Tests.csproj` |
| `12-ruby-rails` | `bundle exec ruby -Itest test/hello_controller_test.rb` |
| `13-react-zustand` | `npm test` |
| `14-angular-ngrx` | `npm test` |
| `15-vue-pinia` | `npm test` |
| `16-openfl` | `haxe test.hxml` |
| `17-react-native` | `npm test` |
| `18-flutter` | `flutter test` |
| `19-kotlin-multiplatform` | `./gradlew allTests` |
| `20-kotlin-quarkus` | `./mvnw -Dtest=GreetingResourceUnitTest test` |
