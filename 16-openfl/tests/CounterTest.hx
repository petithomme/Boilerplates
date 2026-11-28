package;

class CounterTest {
    static function main():Void {
        testIncrementAndReset();
        Sys.println("PASS: 1 test (counter increment and reset)");
    }

    static function testIncrementAndReset():Void {
        var counter = new Counter();
        counter.increment();
        if (counter.count != 1) throw "Increment must set the count to 1";
        counter.reset();
        if (counter.count != 0) throw "Reset must restore zero";
    }
}
