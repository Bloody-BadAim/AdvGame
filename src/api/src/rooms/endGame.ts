import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession, resetPlayerSession } from "../instances";
import { AboutRoom } from "./aboutRoom";
import { LakeSideRoom } from "./lakeSideRoom";

export const EndGameRoomAlias: string = "Victory!";

export class EndGameRoom extends Room {
    public getPointerPosition(): { x: number; y: number } {
        return { x: -100, y: 0 };
    }

    public constructor() {
        super(EndGameRoomAlias);
    }

    public name(): string {
        return "Victory!";
    }

    public image(): string[] {
        return ["map"];
    }
    public images(): string[] {
        return ["endgame"];
    }
    public objects(): GameObject[] {
        return [this];
    }
    public imageright(): string[] {
        return ["dwarf"];
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }

    public actions(): Action[] {
        return [
            new CustomAction("start-game", "Start Game", false),
            new CustomAction("about", "About us", false),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["New game?"]);
    }

    public custom(alias: string, _gameObjects?: GameObject[]): ActionResult | undefined {
        if (alias === "start-game") {
            const room: LakeSideRoom = new LakeSideRoom();

            //Set the current room to the example room
            resetPlayerSession();
            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        if (alias === "about") {
            const room: AboutRoom = new AboutRoom();
            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
