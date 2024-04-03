import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession, resetPlayerSession } from "../instances";
import { kopmuntRoom } from "./kopmuntRoom";



export const portRoomAlias:string = "portRoom";
export class portRoom extends Room {
    public constructor () {
        super(portRoomAlias);
    }
    public name(): string {
        return "port";
    }
    public getPointerPosition(): { x: number; y: number } {
        return { x: 122, y: 113 };
    }
    public examine(): ActionResult | undefined {
       //tekst
       return new TextActionResult([ "The bridge feels familiar, as if you've walked this path before. The same path.", 
       "There's a sense of recognition, a connection that puzzles you. You wonder why this place seems known to you.",
       "Just when you thought your journey couldn't get more challenging, you find yourself at the entrance to a castle.",
       "The castle doors seem to beckon you, as if calling you home. Standing before the entrance is a knight,", 
       "his demeanor fearless, ready to confront whatever—or whoever—approaches.", 

    ]);

    }
    public images(): string[] {
        return ["poort"];
    }
    public image(): string[] {
        return ["map4"];
    }
    public objects(): GameObject[] {
        return [this];
    }
    public actions(): Action[] {
        return [new ExamineAction(),
        
        new CustomAction("kop-munt", "talk to Knight", false)
        ]; 
    }
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
  
if (alias === "exit") {
    resetPlayerSession();
    return (["Welcome back!!"]);
}

if (alias === "kop-munt") {
    const room: kopmuntRoom = new kopmuntRoom();
 
    getPlayerSession().currentRoom = room.alias;
    return room.examine();
 }


    return undefined;
    }

  
}