import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
import {  KeyItem, KeyItemAlias } from "../items/KeyItem";
import { PlayerSession } from "../types";
import { portRoom } from "../rooms/portRoom";

export const DwergcharacterAlias: string = "dwarf";
export class DwergCharacter extends Character implements Examine {
    public constructor() {
        super(DwergcharacterAlias, ExamineActionAlias);
    }

    public talk(choiceId?: number | undefined): ActionResult | undefined {
        const playerSession: PlayerSession = getPlayerSession();

        // If user chooses option 1, the code below will happen.
        if (choiceId === 1) {
            //This text will show when user chooses option 1
            return new TalkActionResult(
                this,
                [
                    `Deciding against giving up the stone, you hold onto it, feeling its presence in 
                    your pocket. The Dwarf of Letters watches you, waiting. You choose to keep the
                     mysterious stone, ready to face whatever comes from this decision as you
                      continue on your journey.`
                ],
                [new TalkChoiceAction(5, "next room")]
            );
        }
        if (choiceId === 2) {
            playerSession.inventory = [];
            console.log(playerSession.inventory);
            return new TalkActionResult(
            
                this,
                [
                    `Yet, something inside you trusts him; you feel a compelling urge to give him the stone.
                     So, you relinquish it. In exchange, he offers you guidance across the peculiar bridge and hands you a key.`,
                ],
                [new TalkChoiceAction(3, "inspect key")]
            );
        }
        if (choiceId === 3) {
            playerSession.inventory.push(KeyItemAlias);
            console.log(playerSession.inventory);
            return new TalkActionResult(
                this,
                ["the key you received may be used for a gate in the future, keep it safe!"],
                [new TalkChoiceAction(4, "next room")]
            );
        }
        if (choiceId === 4) {
            // If they choose 4, this code wil lead them to the next room so they can continue their journey.
            const room: portRoom = new portRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        if (choiceId === 5) {
            // Same for option 5.
            const room: portRoom = new portRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        console.log(playerSession.inventory)
        // these are the first 2 options when you talk to the dwarf.
        return new TalkActionResult(
            this,
            [
                `While speaking with this being, he expresses a need for the stone. 
                To cross the river using his bridge, he insists you must hand over 
                the stone to him or you can stride on the bridge without giving it up.
                 He refers to it as his bridge, as though this small man could have 
                 constructed the formidable structure that stands behind him.`,
            ],
            [new TalkChoiceAction(1, "keep stone"), new TalkChoiceAction(2, "give stone")]
        );
        
    }

    public name(): string {
        return "dwarf";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The dwarf wants to be in contact with you!"]);
    }
}
