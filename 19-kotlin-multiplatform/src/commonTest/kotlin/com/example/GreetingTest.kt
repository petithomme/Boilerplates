package com.example

import kotlin.test.Test
import kotlin.test.assertEquals

class GreetingTest {
    @Test
    fun defaultGreeting() {
        assertEquals("Hello, world!", greeting())
    }

    @Test
    fun namedGreeting() {
        assertEquals("Hello, Kotlin!", greeting("Kotlin"))
    }
}
