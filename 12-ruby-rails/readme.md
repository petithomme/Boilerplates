# Ruby on Rails

Requires Ruby 3.4+, Bundler 2.6+, and native gem build tools.
Uses Rails 8.1 and Puma. On Windows, use WSL or RubyInstaller with Devkit.

Run these commands from this folder:

```sh
bundle install
bundle exec rails server
```

Open http://localhost:3000/ or http://localhost:3000/health.

This is an API-only Rails app. `config/routes.rb` maps the URLs to
`app/controllers/hello_controller.rb`. Active Record is disabled, so no database
or migrations are needed. Add models/database support when your project needs it.

Inspect routes with `bundle exec rails routes` and check autoloading with
`bundle exec rails zeitwerk:check`. Change the port with
`bundle exec rails server -p 3001`. Stop with Ctrl+C.

`Gemfile.lock` records resolved gem versions. If Bundler is missing, install it
with `gem install bundler`. For production, set `RAILS_ENV=production` and a
private `SECRET_KEY_BASE` (generate one with `bundle exec rails secret`).

[Framework documentation](https://guides.rubyonrails.org/api_app.html).

## Tests

After `bundle install`, the single Minitest test checks what the greeting controller renders, without starting a server.

```sh
bundle exec ruby -Itest test/hello_controller_test.rb
```
