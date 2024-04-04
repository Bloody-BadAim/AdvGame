import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession } from "../instances";
import { AboutRoom } from "./aboutRoom";
import { LakeSideRoom } from "./lakeSideRoom";

export const StartupRoomAlias: string = "startup";

export class StartupRoom extends Room {
    public getPointerPosition(): { x: number; y: number } {
        return { x: -100, y: 0 };
    }

    public constructor() {
        super(StartupRoomAlias);
    }

    public name(): string {
        return "Start";
    }

    public image(): string[] {
        return ["map"];
    }
    public images(): string[] {
        return ["logo2"];
    }
    public objects(): GameObject[] {
        return [this];
    }
    // public imageright(): string[] {
    //     return ["start"];
    // }

    public actions(): Action[] {
        return [
            new CustomAction("start-game", "Start Game", false),
            new CustomAction("about", "About us", false),
        ];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["To start the game, press on START GAME"]);
    }

    public custom(alias: string, _gameObjects?: GameObject[]): ActionResult | undefined {
        if (alias === "start-game") {
            const room: LakeSideRoom = new LakeSideRoom();

            //Set the current room to the example room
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
