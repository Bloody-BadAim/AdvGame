import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { resetPlayerSession } from "../instances";
import { ThroneBannerItem } from "../items/throneBanner";
import { ThronePaintingItem } from "../items/thronePainting";


export const ThroneRoomAlias: string = "throneroom";
export class ThroneRoom extends Room {

    public constructor() {
        super(ThroneRoomAlias);
    }

    public name(): string {
        return "Throneroom";
    }

    public images(): string[] {
        return ["throneroom"];
    }

    public actions(): Action[] {
        return [ new ExamineAction(),new CustomAction("exit", "Exit the game", false)];

    }

    public objects(): GameObject[] {
        return [this, new ThroneBannerItem(), new ThronePaintingItem()];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["As you enter the throneroom of the king, you're struck by its sheer size and solemnity. The ceilings tower above, adorned with simple yet sturdy stone arches. The walls are lined with tapestries depicting battles and courtly scenes, adding a touch of color to the otherwise austere space. At the far end, the king is patiently waiting on you."]);

    }

    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        if (alias === "exit") {
            resetPlayerSession();
            return (["Welcome back!!"]);
        }
        return undefined;
    }
}