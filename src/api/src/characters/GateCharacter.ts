import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
import { BackDoorRoom } from "../rooms/BackDoorRoom";
// import { BackDoorRoom, } from "../rooms/BackDoorRoom";
import { LakeSideRoom } from "../rooms/lakeSideRoom";

export const GatecharacterAlias: string = "gate";
export class GateCharacter extends Character implements Examine {

    public constructor() {
        super(GatecharacterAlias, ExamineActionAlias);
    }

    public talk(choiceId?: number | undefined): ActionResult | undefined {
        // If user chooses option 1, the code below will happen.
        if (choiceId === 1) {
            //This text will show when user chooses option 1
            return new TalkActionResult(this, ["You entered the key! well done."], [
                new TalkChoiceAction(5, "push the gate open.")
            ]);
        }
        if (choiceId === 2) {
            return new TalkActionResult(this, ["You dropped the key and lost it. Now you dont have anything to open the gate. you lost."], [
                new TalkChoiceAction(3, "back to menus"),
            ]);
        }
    
        if (choiceId === 3) {
            // If they choose 4, this code wil lead them to the next room so they can continue their journey.
            const room: BackDoorRoom = new BackDoorRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        if (choiceId === 5) {
            // Same for option 5.
            const room: LakeSideRoom = new LakeSideRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        // these are the first 2 options when you talk to the dwarf.
        return new TalkActionResult(this, ["You are standing in front of a gate. What are you doing?"], [
            new TalkChoiceAction(1, "Enter key"),
            new TalkChoiceAction(2, "drop key")
        ]);
    }

    public name(): string {
        return "gate";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The gate wants to speak with you!"]);
    }
}
