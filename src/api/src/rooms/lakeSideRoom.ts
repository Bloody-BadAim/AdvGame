import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession, resetPlayerSession } from "../instances";
import { JungleRoom } from "./jungle";


export const LakeSideRoomAlias:string = "lakeside";
export class LakeSideRoom extends Room {
    public constructor () {
        super(LakeSideRoomAlias);
    }
    public name(): string {
        return "Lakeside";
    }
    public getPointerPosition(): { x: number; y: number } {
        return { x: 84, y: 34 };
    }
    public examine(): ActionResult | undefined {
       return new TextActionResult(["In a realm shrouded in mystery, you awaken on a mist covered shore, your past a whisper lost in the wind. Ahead lies the Echoes of Valor, a fortress amidst a land of shadows and secrets, beckoning you to uncover the truth of who you are. This journey is your canvas, painted with challenges and revelations, each step a clue to your forgotten identity. Let courage guide you through this enigmatic landscape, for within the trials and the mysteries that enfold, lies the key to your true self. Embrace the adventure, for in the quest to discover your identity, every moment is a story waiting to unfold."]);
    }
    public images(): string[] {
        return ["lakeside"];
    }
    public image(): string[] {
        return ["map1","lakesideg"];
    }
    public imageright(): string[] {
        return["logo"];
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }
    public objects(): GameObject[] {
        return [this];
    }
    public actions(): Action[] {
        return [new ExamineAction(), new CustomAction("swim","Swim",false),new CustomAction("nextroom", "Walk to the castle", false),new CustomAction("exit", "Exit the game", false)];
    }
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        if (alias === "swim") {
            return new TextActionResult(["Nice fresh water ahh..."]);
    }
    if (alias === "nextroom") {
        const room: JungleRoom = new JungleRoom();

       
        getPlayerSession().currentRoom = room.alias;

        return room.examine();
}
if (alias === "exit") {
    resetPlayerSession();
    return new TextActionResult(["Welcome back!!"]);
}


    return undefined;
}
}