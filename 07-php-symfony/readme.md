# PHP + Symfony

Requires PHP 8.2+ and Composer 2, with ctype, iconv, session, SimpleXML, and
tokenizer enabled. Uses Symfony 7.4 LTS.

Run these commands from this folder:

```sh
composer install
cp .env.example .env
php -S 127.0.0.1:8000 -t public public/index.php
```

Open http://localhost:8000/ or http://localhost:8000/health.

`src/Controller/HelloController.php` defines the JSON routes using attributes.
`src/Kernel.php` loads the configuration in `config/`. No database is required.

Check routes with `php bin/console debug:router` and configuration with
`php bin/console lint:container`. Change `8000` in the server command for another
port. Stop with Ctrl+C.

Copy `.env.example` only on first setup. For deployment, set `APP_ENV=prod`,
`APP_DEBUG=0`, and a random `APP_SECRET`. PHP's built-in server is for development.
On Windows cmd, use `copy .env.example .env` instead of `cp`.

[Framework documentation](https://symfony.com/doc/7.4/index.html).
