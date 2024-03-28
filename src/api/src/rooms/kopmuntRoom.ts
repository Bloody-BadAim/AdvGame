import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession } from "../instances";
import { BackDoorRoom } from "./BackDoorRoom";
import { ThroneRoom } from "./throneRoom";


export const kopmuntRoomAlias:string = "kopmuntRoom";
export class kopmuntRoom extends Room {
    public constructor () {
        super(kopmuntRoomAlias);
    }
    public name(): string {
        return "port";
    }
    public getPointerPosition(): { x: number; y: number } {
        return { x: 118, y: 121 };
    }
    public examine(): ActionResult | undefined {
       return new TextActionResult([ "The knight welcomes you to your castle, but before you can enter,", 
       "he asks for you to choose a side on his coin.",
       "The coin glows under the moonlight, and you feel a pressing urge to make a choice immediately.",
       "THe tosses it into the air.", 
       "As it spins, he asks you to choose which side of the coin you want it to land on.", 
    ]);

    }
    public images(): string[] {
        return ["poort"];
    }
    public image(): string[] {
        return ["map"];
    }
    public objects(): GameObject[] {
        return [this];
    }
    public actions(): Action[] {
        return [new ExamineAction(),
        
        new CustomAction("kop", "Heads", false),
        new CustomAction("munt", "Tails", false)
        ]; 
    }
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
  
if (alias === "kop") {
   const room: ThroneRoom = new ThroneRoom();

   getPlayerSession().currentRoom = room.alias;
   return room.examine();
}

if (alias === "munt") {
    const room: BackDoorRoom = new BackDoorRoom();

   getPlayerSession().currentRoom = room.alias;
   return room.examine();
}



    return undefined;
    }

  
}