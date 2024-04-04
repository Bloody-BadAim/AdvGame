import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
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
        // if you examine the dwarf, this text will show.
        return new TextActionResult([
            `After stashing the stone away, you venture through the wilderness, navigating its intricate paths.
             Unexpectedly, you encounter a diminutive figure positioned by the bridge that spans towards the castle.
             This individual identifies themselves as the Dwarf of Entry, calling out to you and immediately seizing your focus.`,
        ]);
    }

    public name(): string {
        //name of the room in the top
        return "Bridge";
    }

    public images(): string[] {
        // The image of the room
        return ["dwerg"];
    }

    public actions(): Action[] {
        //These are the standard action you can click on in the bottom.
        return [new ExamineAction(), new TalkAction()];
    }
    public imageright(): string[] {
        return["dwarfG"];
    }

    public objects(): GameObject[] {
        //These are the gameobject. We have a Key and a dwarf.
        return [this, new KeyItem(), new DwergCharacter()];
    }

    public getPointerPosition(): { x: number; y: number } {
        return { x: 45, y: 139 };
    }
    public image(): string[] {
        return ["map3"];
    }
}
