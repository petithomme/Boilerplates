using Starter;
using Xunit;

public class EndpointTests
{
    [Fact]
    public void HelloReturnsTheGreeting()
    {
        var result = Endpoints.Hello();

        Assert.Equal(200, result.StatusCode);
        Assert.Equal("Hello, world!", result.Value?.Message);
    }
}
