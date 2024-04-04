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
            `As you keep moving towards the fortress, a shining light pulls you off the path. Hidden in the bushes,
            you find a rock giving off a strange glow. This isn't just any rock; it hums in an odd way, as if it's hiding a secret.
             Now, you have to make a tough choice. If you leave it behind, you can keep going on your journey without worrying about 
             what it might bring. This decision is more than just a fork in the road .`,
        ]);
    }
    public images(): string[] {
        return ["jungle"];
    }
    public image(): string[] {
        return ["map2"];
    }
    public objects(): GameObject[] {
        return [this];
    }
    public imageright(): string[] {
        return["jungleg"];
    }
    public actions(): Action[] {
        const playerSession: PlayerSession = getPlayerSession();
        const actions: (ExamineAction | CustomAction)[] = [
            new ExamineAction(),
            new CustomAction("exit", "Exit the game", false),
        ];
    
        // Only add the 'take' action if the stone has not been taken
        if (!playerSession.stoneTaken) {
            actions.push(new CustomAction("take", "Take the stone", false));
        }
    
        // Add the 'dwarf' action only if the stone has been taken
        if (playerSession.stoneTaken) {
            actions.push(new CustomAction("dwarf", "Go to dwarf", false));
        }
    
        return actions;
    }
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        const playerSession: PlayerSession = getPlayerSession();
        if (alias === "take") {
            playerSession.inventory.push(RockItemAlias);
            playerSession.stoneTaken = true;
            console.log(playerSession.inventory);
            
            return new TextActionResult([
                `The stone you hold is heavy, carrying a weight that now rests on your shoulders. As you examine the stone,
                 you feel its rough edges and the warmth it emits. Despite this, you can't shake off the strong desire to claim it,
                  to make it your own. Its gleam and the slight vibrations it gives off suggest a hidden mystery, enticing you further.`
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