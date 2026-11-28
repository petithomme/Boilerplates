namespace Starter;

public static class Greeting
{
    public static string Create(string[] names)
    {
        var name = names.Length > 0 ? string.Join(" ", names) : "world";
        return $"Hello, {name}!";
    }
}
