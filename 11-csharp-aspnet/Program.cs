using Starter;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", Endpoints.Hello);
app.MapGet("/health", () => new { status = "ok" });

app.Run();
