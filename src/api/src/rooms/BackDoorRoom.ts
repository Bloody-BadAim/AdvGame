import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { ExamineAction } from "../base/actions/ExamineAction";
import { TalkAction } from "../base/actions/TalkAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { GateCharacter } from "../characters/GateCharacter";

export const BackDoorRoomAlias: string = "BackDoor"

export class BackDoorRoom extends Room{
    
    public constructor(){
        super(BackDoorRoomAlias);
    }

    public examine(): ActionResult | undefined{
        return new TextActionResult(["This gate will lead you to the castle"])
    }

    public name(): string {
        return "Backdoor"   
     }

    public images(): string[] {
        return [
            "BackDoor",
        ];
    }
    public actions(): Action[] {
        return [new ExamineAction(), new TalkAction()];
    }

    public objects(): GameObject[]{
        //These are the gameobject. We have a Key and a dwarf.
        return [this, new GateCharacter];
    }

    public getPointerPosition(): { x: number; y: number } {
        return { x: 160, y: 260 };
    }
    public image(): string[] {
        return ["map"];
    }
}