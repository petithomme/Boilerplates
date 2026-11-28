package;

import openfl.display.Sprite;
import openfl.events.Event;
import openfl.events.MouseEvent;
import openfl.text.TextField;
import openfl.text.TextFormat;

class Main extends Sprite {
    private var model = new Counter();
    private var content = new Sprite();
    private var counter:TextField;

    public function new() {
        super();
        addChild(content);
        label("OpenFL Starter", 0, 32);
        label("Hello, world!", 52, 20);
        counter = label("Count: 0", 100, 28);
        button("Increase", 160, () -> {
            model.increment();
            update();
        });
        button("Reset", 220, () -> {
            model.reset();
            update();
        });
        if (stage != null) initialize();
        else addEventListener(Event.ADDED_TO_STAGE, initialize);
    }

    private function initialize(?event:Event):Void {
        removeEventListener(Event.ADDED_TO_STAGE, initialize);
        stage.addEventListener(Event.RESIZE, resize);
        resize();
    }

    private function resize(?event:Event):Void {
        content.x = (stage.stageWidth - 300) / 2;
        content.y = Math.max(20, (stage.stageHeight - 270) / 2);
    }

    private function update():Void {
        counter.text = 'Count: ${model.count}';
    }

    private function label(text:String, y:Float, size:Int):TextField {
        var field = new TextField();
        field.defaultTextFormat = new TextFormat("_sans", size, 0x172033, false, null, null, null, null, "center");
        field.text = text;
        field.width = 300;
        field.height = 44;
        field.y = y;
        field.selectable = false;
        content.addChild(field);
        return field;
    }

    private function button(text:String, y:Float, action:Void->Void):Void {
        var button = new Sprite();
        button.graphics.beginFill(0x2563eb);
        button.graphics.drawRoundRect(0, 0, 300, 48, 12, 12);
        button.graphics.endFill();
        button.y = y;
        button.buttonMode = true;
        button.mouseChildren = false;
        var caption = new TextField();
        caption.defaultTextFormat = new TextFormat("_sans", 20, 0xffffff, true, null, null, null, null, "center");
        caption.text = text;
        caption.width = 300;
        caption.height = 38;
        caption.y = 8;
        caption.selectable = false;
        button.addChild(caption);
        button.addEventListener(MouseEvent.CLICK, _ -> action());
        content.addChild(button);
    }
}
