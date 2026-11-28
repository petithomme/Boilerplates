# PHP + Laravel

Requires PHP 8.3+ and Composer 2. Uses Laravel 13. Enable the standard Laravel
PHP extensions, including ctype, curl, DOM/XML, fileinfo, mbstring, OpenSSL, PDO,
session, and tokenizer. Composer checks the required extensions.

Run these commands from this folder:

```sh
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

Open http://localhost:8000/ or http://localhost:8000/health.

`routes/web.php` defines the JSON routes; `app/Http/Controllers/HelloController.php`
returns the greeting. `bootstrap/app.php` configures Laravel.
Sessions and cache use files; queues run synchronously. No database setup is
needed. Laravel supplies default config; `php artisan config:publish` can copy
config files into `config/` when you need to customize them.

List routes with `php artisan route:list`. Change the port with
`php artisan serve --port=8001`. Stop with Ctrl+C.

Copy `.env.example` only on first setup. Keep `.env` and its generated key private.
Before deployment, set `APP_ENV=production` and `APP_DEBUG=false`.
On Windows cmd, use `copy .env.example .env` instead of `cp`.

[Framework documentation](https://laravel.com/docs/13.x).

## Tests

After `composer install`, PHPUnit checks the greeting controller directly. No server or database is needed.

```sh
composer test
```
