import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession, resetPlayerSession } from "../instances";
import { RockItemAlias } from "../items/RockItem";
import { PlayerSession } from "../types";
import { DwergRoom } from "./DwergRoom";

export const JungleRoomAlias: string = "Jungle";
export class JungleRoom extends Room {
    public constructor() {
        super(JungleRoomAlias);
    }
    public name(): string {
        return "Jungle";
    }
    public getPointerPosition(): { x: number; y: number } {
        return { x: 18, y: 86 };
    }
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `As your journey toward the fortress,
             a peculiar gleam diverts your path.
              Hidden among the wilderness, you discover a rock emitting a mysterious, 
              otherworldly glow. Unlike any mundane stone, its surface is eerily smooth, 
              and it vibrates with a faint, yet unsettling hum, as if containing a storm within its
               bounds.The choice you face now is filled with uncertainty. Leave it, and you continue your 
               journey untouched by its potential peril. This decision is more than a mere fork in the road.`,
        ]);
    }
    public images(): string[] {
        return ["jungle"];
    }
    public image(): string[] {
        return ["map2","loading"];
    }
    public objects(): GameObject[] {
        return [this];
    }
    public actions(): Action[] {
        return [
            new ExamineAction(),
            new CustomAction("take", "Take the stone", false),
            new CustomAction("exit", "Exit the game", false),
            new CustomAction("dwarf", "go to dwarf", false),
        ];
    }
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        const playerSession: PlayerSession = getPlayerSession();
        if (alias === "take") {
            playerSession.inventory.push(RockItemAlias);
            console.log(playerSession.inventory);

            return new TextActionResult([
                `The stone in your grasp was heavy,laden with an invisible burden that now rested on your shoulders.
                 And yet, there was an undeniable urge to claim it, to make it yours. Its gleam and subtle vibrations hinted at
                  a hidden splendor and arcane might, compelling you to shield it from the world's eyes. So, you tucked it away in your pocket,
                   a secret gem, imbued with mystery and significance, too precious to expose to the daylight.`
                ,
            ]);
        }

        if (alias === "exit") {
            resetPlayerSession();
            return new TextActionResult(["Welcom!!"]);
        }
        if (alias === "dwarf") {
            const room: DwergRoom = new DwergRoom();

            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return undefined;
    }
}