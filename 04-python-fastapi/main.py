from fastapi import FastAPI

app = FastAPI(title="Starter API")


@app.get("/")
async def hello() -> dict[str, str]:
    return {"message": "Hello, world!"}


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
