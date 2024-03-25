<<<<<<< HEAD
import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession, getRoomByAlias } from "../instances";
import { ExampleRoom } from "./ExampleRoom";
import { LakesideRoom } from "./LakesideRoom";

export const StartupRoomAlias: string = "startup";

export class StartupRoom extends Room {
    public constructor() {
        super(StartupRoomAlias);
    }

    public name(): string {
        return "Example Game";
    }

    public images(): string[] {
        return ["startup"];
    }

    public actions(): Action[] {
        return [new CustomAction("start-game", "Start Game", false)];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["This is an example."]);
    }

    public custom(alias: string, _gameObjects?: GameObject[]): ActionResult | undefined {
        if (alias === "start-game") {
            const room: LakesideRoom = new LakesideRoom();

            //Set the current room to the example room
            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
=======
import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession } from "../instances";
//import { ExampleRoom } from "./ExampleRoom";
import { LakeSideRoom } from "./lakeSideRoom";

export const StartupRoomAlias: string = "startup";

export class StartupRoom extends Room {
    public getPointerPosition(): { x: number; y: number; } {
        return { x: 0, y: 0 };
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
        return ["gamechangers"];
    }
    public objects(): GameObject[] {
        return [this];
    }

    public actions(): Action[] {
        return [new CustomAction("start-game", "Start Game", false), new CustomAction("about", "About us", false)];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["This is the beginning."]);
    }

    public custom(alias: string, _gameObjects?: GameObject[]): ActionResult | undefined {
        if (alias === "start-game") {
            const room: LakeSideRoom = new LakeSideRoom();

            //Set the current room to the example room
            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        if (alias === "about") {
            return new TextActionResult(["Welcome to GameChangers, where diversity meets passion and creativity.",
                "At GameChanngers, we're not just a team; we are a dynamic quartet of first-year software engineers, Ibtisam, Koen, Matin, and Taco. We bring together a diverse array of skills, passion, and creativity under one flag. But it's precisely this diversity that makes us strong and unique, enabling us to form an invincible unity.",
                "Our mission? To deliver an experience that takes the player on an unprecedented journey full of challenges, depth, and imagination. At GameChanngers, we are determined to push the boundaries of the known and to successfully complete this project."]);
        }
        return undefined;
    }
}
>>>>>>> 6fd6ae89f6d1200fd370f294683dabfcca1b5b26
