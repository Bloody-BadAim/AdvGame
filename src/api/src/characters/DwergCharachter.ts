import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";

export const DwergcharacterAlias: string = "dwarf"
export class DwergCharacter extends Character implements Examine{

    public constructor(){
        super(DwergcharacterAlias, ExamineActionAlias)
    }
    public talk(choiceId?: number | undefined): ActionResult | undefined {
        if(choiceId === 1){
            return new TextActionResult(["You kept the stone to yourself. Now the dwarf is very angry and killed you!"]);
        }
        if(choiceId === 2){
            return new TalkActionResult (this, ["The dwarf is happy you gave the stone. In return he gives you a key, and acces to the next room!"], [
                new TalkChoiceAction(1, "next room"),
            ])
        }
        return new TalkActionResult (this, ["The dwarf wants the stone from you. Do you give the stone or do you keep the stone?"], [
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