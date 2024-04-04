import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { TalkAction } from "../base/actions/TalkAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { RiddlerCharacter } from "../characters/riddlerCharacter";
import { resetPlayerSession } from "../instances";
import { RiddleBookItem } from "../items/riddleBook";
import { RiddlePaperItem } from "../items/riddlePaper";

export const RiddleRoomAlias: string = "riddleroom";

export class RiddleRoom extends Room {
    
    public constructor() {
        super(RiddleRoomAlias);
    }

    public getPointerPosition(): { x: number; y: number; } {
        return { x: 138, y: 76 };
    }
    public name(): string {
        return "Riddleroom";
    }

    public images(): string[] {
        return ["riddler"];
        
    }
    public image(): string[] {
        return ["map7","riddlerg"]; 
    }
    public imageright(): string[] {
        return["logo"];
    }

    public actions(): Action[] {
        return [ new ExamineAction(), new TalkAction(),new CustomAction("exit", "Exit the game", false)];

    }

    public objects(): GameObject[] {
        return [this, new RiddleBookItem(), new RiddlePaperItem(), new RiddlerCharacter()];
    }
    public examine(): ActionResult | undefined {
        return new TextActionResult(["The castle's rear entrance leads straight into the chamber of the infamous Riddler. Within, darkness envelops the space, with books and papers strewn about. Candles cast a flickering glow, and at the room's center, the Riddler sits behind his desk."]);
    }

    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        if (alias === "exit") {
            resetPlayerSession();
            return (["Welcome back!"]);
        }
        return undefined;
    }
}