import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
import { KeyItemAlias } from "../items/KeyItem";
import { LakeSideRoom } from "../rooms/lakeSideRoom";
import { PlayerSession } from "../types";

export const DwergcharacterAlias: string = "dwarf";
export class DwergCharacter extends Character implements Examine {

    public constructor() {
        super(DwergcharacterAlias, ExamineActionAlias);
    }

    public talk(choiceId?: number | undefined): ActionResult | undefined {
        if (choiceId === 1) {
            return new TalkActionResult(this, ["You kept the stone to yourself. Enter the next room."], [
                new TalkChoiceAction(5, "next room")
            ]);
        }
        if (choiceId === 2) {
            return new TalkActionResult(this, ["The dwarf is happy you gave the stone. In return he gives you a key, and access to the next room!"], [
                new TalkChoiceAction(3, "inspect key"),
            ]);
        }
        if (choiceId === 3) {
            return new TalkActionResult(this, ["the key you received may be used in the future, keep it safe!"], [
                new TalkChoiceAction(4, "next room")
            ]);
        }
        if (choiceId === 4) {
            const room: LakeSideRoom = new LakeSideRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        if (choiceId === 5) {
            const room: LakeSideRoom = new LakeSideRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return new TalkActionResult(this, ["The dwarf wants the stone from you. Do you give the stone or do you keep the stone?"], [
            new TalkChoiceAction(1, "keep stone"),
            new TalkChoiceAction(2, "give stone")
        ]);
    }

    public name(): string {
        return "dwarf";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The dwarf wants to be in contact with you!"]);
    }
}
