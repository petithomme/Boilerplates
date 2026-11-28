package com.example.starter;

import java.util.Map;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class HelloControllerTest {
    @Test
    void helloReturnsGreeting() {
        assertEquals(Map.of("message", "Hello, world!"), new HelloController().hello());
    }
}
