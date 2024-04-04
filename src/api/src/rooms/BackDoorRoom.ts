import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { ExamineAction } from "../base/actions/ExamineAction";
import { TalkAction } from "../base/actions/TalkAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { GateCharacter } from "../characters/GateCharacter";

export const BackDoorRoomAlias: string = "BackDoor";

export class BackDoorRoom extends Room {
    public constructor() {
        super(BackDoorRoomAlias);
    }
    // examine function with text.
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `Terrified, you sprint away from the crazed knight, whose sole intent appears to be your demise. 
        Frantically, you seek an alternate entrance to the grand castle, hoping for safety within its walls.`,
        ]);
    }
    // Name of the room.
    public name(): string {
        return "Backdoor";
    }
    // The background image.
    public images(): string[] {
        return ["backdoorN"];
    }
    public actions(): Action[] {
        // The actions you can click on as user.
        return [new ExamineAction(), new TalkAction()];
    }

    public objects(): GameObject[] {
        //This is the gameobject for the gate.
        return [this, new GateCharacter()];
    }
    //The pointer on the map so you can see where you are.
    public getPointerPosition(): { x: number; y: number } {
        return { x: 161, y: 105 };
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }
    //The map image.
    public image(): string[] {
        return ["map5"];
    }
    public imageright(): string[] {
        return ["back"];
    }
}
