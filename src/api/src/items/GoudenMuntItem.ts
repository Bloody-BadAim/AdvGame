import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const GoudenMuntItemAlias: string = "gouden-munt";
export class GoudenMuntItem extends Item implements Examine {
    public constructor(){
        super(GoudenMuntItemAlias, ExamineActionAlias);
    }

    public name(): string {
       return "gouden-munt";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["je hebt een gouden munt ontvangen"]);
    }
}