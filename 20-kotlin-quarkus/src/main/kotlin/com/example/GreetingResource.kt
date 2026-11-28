package com.example

import jakarta.ws.rs.GET
import jakarta.ws.rs.Path
import jakarta.ws.rs.Produces
import jakarta.ws.rs.core.MediaType

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
class GreetingResource {
    @GET
    fun hello(): Map<String, String> = mapOf("message" to "Hello, world!")

    @GET
    @Path("health")
    fun health(): Map<String, String> = mapOf("status" to "ok")
}
