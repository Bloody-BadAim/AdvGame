import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { TalkAction } from "../base/actions/TalkAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { DwergCharacter } from "../characters/DwergCharachter";
import { KeyItem } from "../items/KeyItem";

export const DwergRoomAlias: string = "Dwerg";

export class DwergRoom extends Room {

    public constructor() {
        super(DwergRoomAlias);
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["this dwarf is waiting for you"]);
    }

    public name(): string {
        return "room";
    } 

    public images(): string[]{
        return [
            "dwerg",
        ];
    }
    
    public actions(): Action[] { 
        return [new ExamineAction(), new TalkAction()]; 
    }

    public objects(): GameObject[]{
        return [this, new KeyItem(), new DwergCharacter()];
    }
}
