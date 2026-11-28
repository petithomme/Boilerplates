# C# + ASP.NET Core

Requires the .NET 10 SDK.

Run these commands from this folder:

```sh
dotnet run
```

Open http://localhost:5000/ or http://localhost:5000/health.

`Program.cs` creates an ASP.NET Core minimal API and defines the two JSON routes.
`Properties/launchSettings.json` sets the local development URL.

Build or publish:

```sh
dotnet build -c Release
dotnet publish -c Release -o publish
dotnet publish/Starter.dll --urls http://localhost:5000
```

Change the development URL with `dotnet run -- --urls http://localhost:5001`.
The published app requires the ASP.NET Core 10 runtime. No external NuGet packages
are needed. Stop with Ctrl+C.

[Framework documentation](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0).
