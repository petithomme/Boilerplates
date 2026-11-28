# Python + FastAPI

Requires Python 3.12+.

Run these commands from this folder:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Open http://localhost:8000/ or http://localhost:8000/health.
Interactive API documentation is at http://localhost:8000/docs.

`main.py` creates the app and defines both JSON routes.

Change the port with `--port 8001`. Omit `--reload` to run without the file watcher.
Stop with Ctrl+C. On Windows, activate with `.venv\Scripts\activate` (cmd)
or `.venv\Scripts\Activate.ps1` (PowerShell); use `python` if `python3` is unavailable.

[Framework documentation](https://fastapi.tiangolo.com/).

## Tests

With the virtual environment active, run the single async handler test using Python’s built-in `unittest`.

```sh
python -m unittest discover -s tests -v
```
