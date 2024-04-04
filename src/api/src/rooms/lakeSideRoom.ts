import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession } from "../instances";
import { GameOverRoom } from "./gameOver";
import { JungleRoom } from "./jungle";

export const LakeSideRoomAlias: string = "lakeside";
export class LakeSideRoom extends Room {
    public constructor() {
        super(LakeSideRoomAlias);
    }
    public name(): string {
        return "Lakeside";
    }
    public getPointerPosition(): { x: number; y: number } {
        return { x: 84, y: 34 };
    }
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `On a weary day, you awaken on a misty, deserted shore, unsure of where home might lie.
        Before you stretch divergent paths, each promising revelation about your lost identity. 
        These paths beckon, inviting you to choose which one brings you closer to the truth. 
        In this moment of uncertainty, let courage illuminate your way.
       As you gaze ahead, the water gleams in the moonlight, casting an ethereal glow. Yet, amidst the calmness,
        a shadow dances in the water, unsettling the scene.`,
        ]);
    }
    public images(): string[] {
        return ["lakeside"];
    }
    public image(): string[] {
        return ["map1"];
    }
    public imageright(): string[] {
        return ["lakesideg"];
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }
    public objects(): GameObject[] {
        return [this];
    }
    public actions(): Action[] {
        return [
            new ExamineAction(),
            new CustomAction("swim", "Swim", false),
            new CustomAction("nextroom", "Walk to the castle", false),
        ];
    }
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        if (alias === "swim") {
            const room: GameOverRoom = new GameOverRoom();
         
            getPlayerSession().currentRoom = room.alias;

            return new TextActionResult([
                `
                Although wary of the unusual shadow in the water, you choose to go for a swim. Regrettably,
                 you weren't alone in the lake; a massive crocodile ambushed you, dragging you to the depths and leading to a
                  tragic demise.`,
            ]);
        }
        if (alias === "nextroom") {
            const room: JungleRoom = new JungleRoom();

            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
