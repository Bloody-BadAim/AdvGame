import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Room } from "../base/gameObjects/Room";

export const LakesideRoomAlias: string = "lakeside";


export class LakesideRoom extends Room {
    public constructor() {
        super(LakesideRoomAlias);
    }

    public name (): string {
        return "Lakeside";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult (["its a beatu place", "in the distanse u see a monkey"]);
    }
}