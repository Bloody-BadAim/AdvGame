import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Character } from "../base/gameObjects/Character";

export const DwergcharacterAlias: string = "dwarf"
export class DwergCharacter extends Character implements Examine{

    public constructor(){
        super(DwergcharacterAlias, ExamineActionAlias)
    }
    public talk(_choiceId?: number | undefined): ActionResult | undefined {
        return new TextActionResult (["The dwarf wants the stone from you. Do you give the stone or do you keep the stone?"])
    }
    public name(): string {
        return "dwarf";
    } 

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The dwarf wants to be in contact with you!"]);
    }
    
}