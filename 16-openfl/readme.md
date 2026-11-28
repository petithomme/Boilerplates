# OpenFL

Requires [Haxe 4.3.7+ and Neko](https://haxe.org/download/). Uses Haxe, OpenFL
9.5.2, and Lime 8.3.2. Run these commands from this folder:

```sh
haxelib newrepo
haxelib install lime 8.3.2 --quiet
haxelib install openfl 9.5.2 --quiet
haxelib run lime test html5
```

`newrepo` creates a local dependency folder; run it once. The last command builds
the app and opens it in your browser. Click Increase or Reset to change the counter.
Stop the development server with Ctrl+C.

Build without opening a browser:

```sh
haxelib run lime build html5
python3 -m http.server 8080 --directory Export/html5/bin
```

Open http://localhost:8080/. Deploy `Export/html5/bin/` to a static web host.
`src/Main.hx` handles drawing, text, click events, and resizing.
`src/Counter.hx` holds the counter state. `project.xml` selects the entry point, window settings, and dependency
versions. The counter is in memory and resets on reload. No assets are required.

HTML5 is the default documented target. Native targets require additional SDKs;
see [Lime platform setup](https://lime.openfl.org/docs/home/).

## Tests

The single test checks `src/Counter.hx` using Haxe’s interpreter. It needs only Haxe, with no browser or OpenFL runtime.

```sh
haxe test.hxml
```
