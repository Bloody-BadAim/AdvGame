import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
import { RockItemAlias } from "../items/RockItem";
import { KeyItemAlias } from "../items/KeyItem";
import { StartupRoom } from "../rooms/StartupRoom";
import { RiddleRoom } from "../rooms/riddleRoom";
import { GameOverRoom } from "../rooms/gameOver";

export const GatecharacterAlias: string = "guard";
export class GateCharacter extends Character implements Examine {
    public constructor() {
        super(GatecharacterAlias, ExamineActionAlias);
    }

    public name(): string {
        return "guard";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The guard wants to speak with you!"]);
    }

    public talk(choiceId?: number | undefined): ActionResult | undefined {
        // If user chooses option 1, the code below will happen.
        // eslint-disable-next-line @typescript-eslint/no-unused-vars

        if (choiceId === 1) {
            //This text will show when user chooses option 1
            return new TalkActionResult(
                this,
                ["You entered the key! Well done."],
                [new TalkChoiceAction(5, "Push the gate open.")]
            );
        }
        if (choiceId === 2) {
            const room: GameOverRoom = new GameOverRoom();
            getPlayerSession().currentRoom = room.alias;
            return new TextActionResult([
                `It appears you're missing the essential key to open this. Instead, you decide to use the stone to unlock the door. 
            Upon attempting to unlock it, the guard stopped you, who ended your life with a swift swing of his sword.`,
            ]);
        }

        if (choiceId === 3) {
            // If they choose 4, this code wil lead them to the next room so they can continue their journey.
            const room: StartupRoom = new StartupRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        if (choiceId === 5) {
            // Same for option 5.
            const room: RiddleRoom = new RiddleRoom();
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        // Controleer of de speler de sleutel in zijn inventaris heeft
        const inventory: string[] = getPlayerSession().inventory;
        if (inventory.includes(KeyItemAlias)) {
            return new TalkActionResult(
                this,
                [
                    "The guard harbors significant suspicion toward you. You're fortunate to possess the key; otherwise, he might have inflicted harm upon you.",
                ],
                [new TalkChoiceAction(1, "Enter key")]
            );
        } else if (inventory.includes(RockItemAlias)) {
            return new TalkActionResult(
                this,
                [
                    "The guard refuses to engage with you due to your lack of the key. Your final recourse is to forcibly open the gate and attempt entry.",
                ],
                [new TalkChoiceAction(2, "Smash rock")]
            );
        }
        return undefined;
    }
}
