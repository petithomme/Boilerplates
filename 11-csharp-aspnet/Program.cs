var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => new { message = "Hello, world!" });
app.MapGet("/health", () => new { status = "ok" });

app.Run();
