package com.example

import io.quarkus.test.junit.QuarkusTest
import io.restassured.RestAssured.given
import org.hamcrest.Matchers.equalTo
import org.junit.jupiter.api.Test

@QuarkusTest
class GreetingResourceTest {
    @Test
    fun greeting() {
        given().`when`().get("/").then()
            .statusCode(200)
            .contentType("application/json")
            .body("message", equalTo("Hello, world!"))
    }

    @Test
    fun health() {
        given().`when`().get("/health").then()
            .statusCode(200)
            .body("status", equalTo("ok"))
    }

    @Test
    fun missingRoute() {
        given().`when`().get("/missing").then().statusCode(404)
    }
}
