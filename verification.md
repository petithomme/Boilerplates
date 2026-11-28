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

The HTTP checks use [scripts/smoke.py](scripts/smoke.py): exact JSON for `/` and
`/health`, plus a 404 for an unknown route. GraphQL additionally checks the
default greeting, a variable-based query, and rejection of an unknown field.
FastAPI additionally checks `/docs` and the OpenAPI schema. Total: **35 passing
HTTP checks across 10 web apps**, plus the two console applications.
The nine Node HTTP checks also passed with the TypeScript development watchers.

Both Composer manifests validate. Composer reports an optional warning because
no project license has been chosen. PHP dependency resolution is constrained to
PHP 8.3 for Laravel and PHP 8.2 for Symfony; execution was tested on PHP 8.5.
Other minimum runtime versions in the READMEs were not separately tested.

Dependency locks are included for npm, Composer, Cargo, Go, and Bundler. Python's
direct dependencies are pinned in each `requirements.txt`. Build products,
downloaded dependencies, local databases, and generated secrets are excluded
from the starter source. All temporary test servers and containers were stopped.
