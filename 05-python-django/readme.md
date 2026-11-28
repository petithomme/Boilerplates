# Python + Django

Requires Python 3.12+. Uses Django 5.2 LTS and local SQLite.

Run these commands from this folder:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open http://localhost:8000/ or http://localhost:8000/health.

`core/views.py` defines the JSON responses; `config/urls.py` connects URLs to
views. Settings live in `config/settings.py`. Migrations create `db.sqlite3`.

Optional admin login: run `python manage.py createsuperuser`, then visit
http://localhost:8000/admin/. Check configuration with `python manage.py check`.
Change the port with `python manage.py runserver 8001`. Stop with Ctrl+C.

These defaults are for local development. Before deployment, set
`DJANGO_DEBUG=0`, a random `DJANGO_SECRET_KEY`, and comma-separated
`DJANGO_ALLOWED_HOSTS` in the environment.

On Windows, activate with `.venv\Scripts\activate` (cmd) or
`.venv\Scripts\Activate.ps1` (PowerShell); use `python` if `python3` is unavailable.

[Framework documentation](https://docs.djangoproject.com/en/5.2/).

## Tests

With the virtual environment active, run the single view test. It uses `SimpleTestCase` and needs no database.

```sh
python manage.py test
```
