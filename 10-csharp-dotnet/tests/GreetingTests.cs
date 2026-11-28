using Starter;
using Xunit;

public class GreetingTests
{
    [Fact]
    public void GreetingUsesTheSuppliedName()
    {
        Assert.Equal("Hello, Ada Lovelace!", Greeting.Create(["Ada", "Lovelace"]));
    }
}
