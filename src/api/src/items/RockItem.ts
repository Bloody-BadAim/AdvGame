import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const RockItemAlias: string = "rock";
export class RockItem extends Item implements Examine {
    public constructor() {
        super(RockItemAlias, ExamineActionAlias);
    }

    public name(): string {
        return "rock";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["There is a rock hidden in this room!"]);
    }
}
