package com.example

import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test

class GreetingResourceUnitTest {
    @Test
    fun helloReturnsGreeting() {
        assertEquals(mapOf("message" to "Hello, world!"), GreetingResource().hello())
    }
}
