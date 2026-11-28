using Microsoft.AspNetCore.Http.HttpResults;

namespace Starter;

public record GreetingResponse(string Message);

public static class Endpoints
{
    public static Ok<GreetingResponse> Hello() =>
        TypedResults.Ok(new GreetingResponse("Hello, world!"));
}
