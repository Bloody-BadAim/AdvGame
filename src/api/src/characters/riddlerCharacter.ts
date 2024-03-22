import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";


export const RiddleCharacterAlias: string = "riddler";


export class RiddlerCharacter extends Character implements Examine {
    public constructor() {
        super(RiddleCharacterAlias, ExamineActionAlias);
    }
    
    public name(): string {
        return "Riddler";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The Riddler is anxiously scribbling in one his notebooks."]);
    }
    
    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            return new TextActionResult(["The king grabs your ass"]);
        } 
        if (choiceId === 2) {
            return new TextActionResult(["No no no you dirty minded silly goose, its a cucumber."]);
        }
    
        return new TalkActionResult(this, ["Greetings, I am Rizzler the Riddler and i have a riddle for you!", "What is long, hard and has cum in the middle? "], [
            new TalkChoiceAction(1, "Are you okay?"), 
            new TalkChoiceAction(2, "A penis"),
        ]);
    }
}