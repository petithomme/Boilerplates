# Java + Spring Boot

Requires JDK 21+ and Maven 3.6.3+. Uses Spring Boot 4.2.

Run these commands from this folder:

```sh
mvn spring-boot:run
```

Open http://localhost:8080/ or http://localhost:8080/health.

`Application.java` starts Spring Boot; `HelloController.java` defines the two JSON
routes. Both live in `src/main/java/com/example/starter/`.

Build a runnable JAR:

```sh
mvn package
java -jar target/spring-boot-starter-0.0.1-SNAPSHOT.jar
```

Set `PORT` to change port 8080, for example `PORT=8081 mvn spring-boot:run`.
Dependencies are downloaded automatically by Maven. Stop with Ctrl+C.

[Framework documentation](https://docs.spring.io/spring-boot/).

## Tests

The single JUnit test calls `HelloController` directly; it does not start Spring or a server.

```sh
mvn test
```
