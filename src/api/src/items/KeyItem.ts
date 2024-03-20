import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const KeyItemAlias: string = "gouden-munt";
export class KeyItem extends Item implements Examine {
    public constructor(){
        super(KeyItemAlias, ExamineActionAlias);
    }

    public name(): string {
       return "Key";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["This key may be used in a different room!"]);
    }
}