import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
//import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { TalkAction } from "../base/actions/TalkAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { KingCharacter } from "../characters/kingCharacter";
import { resetPlayerSession } from "../instances";
import { ThroneBannerItem } from "../items/throneBanner";
import { ThronePaintingItem } from "../items/thronePainting";
//import { RiddleRoom } from "./riddleRoom";


export const ThroneRoomAlias: string = "throneroom";
export class ThroneRoom extends Room {
    
    
    public constructor() {
        super(ThroneRoomAlias);
    }
    public getPointerPosition(): { x: number; y: number; } {
        return { x: 138, y: 76 };
    }

    public name(): string {
        return "Throneroom";
    }

    public images(): string[] {
        return ["throneroom"];
    }

    public image(): string[] {
        return ["map7"];
    }

    public getPointerPosition(): { x: number; y: number; } {
        return { x: 159, y: 96 };
    }

    public actions(): Action[] {
        return [ new ExamineAction(), new TalkAction()];

    }

    public objects(): GameObject[] {
        return [this, new ThroneBannerItem(), new ThronePaintingItem(), new KingCharacter()];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["Entering the throne room feels like stepping into a story with grandeur and history. The ceilings soar above, supported by sturdy stone arches, while colorful embroideries line the walls, depicting stories of battles and royal events. At the far end of the room, the king sits patiently, his presence both commanding and welcoming. It's a moment charged with anticipation, as if the next chapter of your story is about to unfold in his presence."]);

    }

    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        
        if (alias === "exit") {
            resetPlayerSession();
            return (["Welcome back!!"]);
        }
        /*
        if (alias === "riddle") {
            const room: RiddleRoom = new RiddleRoom();

            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        */
        return undefined;
    }
}