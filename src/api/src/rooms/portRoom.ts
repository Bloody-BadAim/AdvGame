import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Action } from "../base/actions/Action";
import { CustomAction } from "../base/actions/CustomAction";
import { ExamineAction } from "../base/actions/ExamineAction";
import { GameObject } from "../base/gameObjects/GameObject";
import { Room } from "../base/gameObjects/Room";
import { getPlayerSession, resetPlayerSession } from "../instances";
import { kopmuntRoom } from "./kopmuntRoom";

//Hier wordt de Alias voor "portRoom" uit een constante string gexporteert
export const portRoomAlias: string = "portRoom";
//deffinieert een klasse uit "portRoom", en bereidt die uit de basis "room" klasse
export class portRoom extends Room {
    // constructor van de klasse, deze wordt geroepen wanneer een neiuwe instatie van 'kopmuntRoom' wordt gemaakt.
    public constructor() {
        super(portRoomAlias);
    }
    //metode die de naam van de kamer retourneert als string. Geeft de locatie weer.
    public name(): string {
        return "Gate";
    }
    // geeft weer dat de plaats van de speler, in de map
    public getPointerPosition(): { x: number; y: number } {
        return { x: 122, y: 113 };
    }
    public imageright(): string[] {
        return["logo"];
    }
    //methode die een actie mogelijk maakt en resulteert in een tekst uitkomst
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `The bridge feels familiar, as if you've walked this path before. The same path. 
       There's a sense of recognition, a connection that puzzles you. You wonder why this place seems known to you.
       Just when you thought your journey couldn't get more challenging, you find yourself at the entrance to a castle.
       The castle doors seem to beckon you, as if calling you home. Standing before the entrance is a knight,
       his demeanor fearless, ready to confront whatever—or whoever—approaches.`,
        ]);
    }
    //methode dat een foto genaamd poort uit de file images retourneert, voor deze kamer
    public images(): string[] {
        return ["poort"];
    }
    //methode dat een foto genaamd poort uit de file images retourneert, voor deze kamer
    public image(): string[] {
        return ["map4","knight"];
    }
    /*methode die een lijst van 'GameObject'-instansties retourneert die in deze kamer bevinden.
    Het retourneert 'this' wat deze kamer inhoudt*/
    public objects(): GameObject[] {
        return [this];
    }
    /* methode die de actie-instanties retourneert die beschikbaar zijn in deze kamer. 
    examineActie en de CustomACtion om de speler interactie met de kamer te bieden */
    public actions(): Action[] {
        return [new ExamineAction(), new CustomAction("kop-munt", "talk to Knight", false)];
    }
    /* methode die een aangepaste actie mogelijk maakt op basis van de gegeven alias
    verwacht een alias en een lijst met GameObject */
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        // als de alias 'exit' is, wordt de speelsessie gerest. Om de spel te verlaten of opnieuw te starten
        if (alias === "exit") {
            resetPlayerSession();
            return ["Welcome back!!"];
        }
        // als de alias 'kop-munt' is, betekent dat dit dat de speler terug gaat naar 'kop-munt' kamer
        if (alias === "kop-munt") {
            const room: kopmuntRoom = new kopmuntRoom();
            // update de huidige sessie van de speler naar de alias van de troonkamer
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        return undefined;
    }
}
