# C# + .NET console

Requires the .NET 10 SDK.

Run these commands from this folder:

```sh
dotnet run
```

`Program.cs` prints `Hello, world!`. Pass a name with `dotnet run -- Alice` to
print `Hello, Alice!`. This is a console application using the .NET SDK.

Build or publish:

```sh
dotnet build -c Release
dotnet publish -c Release -o publish
dotnet publish/Starter.dll
```

The published application requires the .NET 10 runtime on the destination machine.
The application itself needs no external NuGet packages; the tests use xUnit.

[Framework documentation](https://learn.microsoft.com/en-us/dotnet/core/tutorials/with-visual-studio-code).

## Tests

The single xUnit test checks `Greeting.Create`. The first run restores the test-only NuGet packages automatically.

```sh
dotnet test tests/Starter.Tests.csproj
```
