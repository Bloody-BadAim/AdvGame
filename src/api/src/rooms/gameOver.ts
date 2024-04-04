import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { resetPlayerSession } from "../instances";

export const GameOverRoomAlias: string = "gameover";
export class GameOverRoom extends Room {
    public examine(): ActionResult | undefined {
        return new TextActionResult(["You made the wrong decision!"]);
    }

    public getPointerPosition(): { x: number; y: number } {
        return { x: -110, y: 0 };
    }

    public constructor() {
        super(GameOverRoomAlias);
    }
    public imageright(): string[] {
        return ["youdead"];
    }

    public name(): string {
        return "Game Over";
    }

    public images(): string[] {
        return ["YouLost"];
    }
    public image(): string[] {
        return ["map"];
    }

    public actions(): Action[] {
        return [new CustomAction("exit", "Exit the game", false)];
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }

    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        if (alias === "exit") {
            resetPlayerSession();
            return new TextActionResult(["Try to beat the game this time!"]);
        }
        return undefined;
    }
}
