import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";

 export const DwergRoomAlias: string = "Dwerg";

 export class DwergRoom extends Room {

    public constructor() {
        super(DwergRoomAlias);
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult (["praat met de dwerg"]);
    }

    public name(): string {
        return "Dwerg";
    } 

    public images(): string[]{
        return [
            "dwerg"
        ];
    }

    public objects(): GameObject[]{
        return[];
    }
}