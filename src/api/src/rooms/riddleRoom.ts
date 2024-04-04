import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { ExamineAction } from "../base/actions/ExamineAction";
import { TalkAction } from "../base/actions/TalkAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { RiddlerCharacter } from "../characters/riddlerCharacter";
import { RiddleBookItem } from "../items/riddleBook";
import { RiddlePaperItem } from "../items/riddlePaper";

export const RiddleRoomAlias: string = "riddleroom";

export class RiddleRoom extends Room {
    public constructor() {
        super(RiddleRoomAlias);
    }

    public getPointerPosition(): { x: number; y: number } {
        return { x: 138, y: 76 };
    }
    public name(): string {
        return "Riddleroom";
    }

    public images(): string[] {
        return ["riddler2"];
    }
    public image(): string[] {
        return ["map7"];
    }
    public imageright(): string[] {
        return["riddleG"];
    }

    public actions(): Action[] {
        return [ new ExamineAction(), new TalkAction()];

    }

    public objects(): GameObject[] {
        return [this, new RiddleBookItem(), new RiddlePaperItem(), new RiddlerCharacter()];
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "The castle's rear entrance leads straight into the chamber of the infamous Riddler. Within, darkness envelops the space, with books and papers strewn about. Candles cast a flickering glow, and at the room's center, the Riddler sits behind his desk.",
        ]);
    }
}