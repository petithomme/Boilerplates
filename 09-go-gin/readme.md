# Go + Gin

Requires Go 1.25+. Uses Gin 1.12.

Run these commands from this folder:

```sh
go mod download
go run .
```

Open http://localhost:8080/ or http://localhost:8080/health.

`main.go` creates the Gin router and defines the two JSON routes. Proxy headers
are not trusted by default; configure trusted proxies if deploying behind one.

Build a standalone executable:

```sh
go build -o bin/server .
./bin/server
```

On Windows use `go build -o bin/server.exe .` and `bin\server.exe`.
Set `PORT` to change port 8080, for example `PORT=8081 go run .`.
Run `go vet ./...` for static checks. Stop with Ctrl+C.

[Framework documentation](https://gin-gonic.com/en/docs/).

## Tests

The single test uses Go’s built-in test runner and an in-memory response recorder to check the greeting handler.

```sh
go test ./...
```
