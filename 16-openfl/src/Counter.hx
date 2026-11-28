package;

class Counter {
    public var count(default, null):Int = 0;

    public function new() {}

    public function increment():Void {
        count++;
    }

    public function reset():Void {
        count = 0;
    }
}
