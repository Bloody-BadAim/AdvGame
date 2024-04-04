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

//Hier wordt de Alias voor "kopmuntRoom" uit een constante string gexporteert
export const kopmuntRoomAlias: string = "kopmuntRoom";
//deffinieert een klasse uit "kopmuntRoom", en bereidt die uit de basis "room" klasse
export class kopmuntRoom extends Room {
    // constructor van de klasse, deze wordt geroepen wanneer een neiuwe instatie van 'kopmuntRoom' wordt gemaakt.
    public constructor() {
        super(kopmuntRoomAlias);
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
        return["gateG"];
    }
    //methode die een actie mogelijk maakt en resulteert in een tekst uitkomst
    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `The knight welcomes you to your castle, but before you can enter, 
       he asks for you to choose a side on his coin.
       The coin glows under the moonlight, and you feel a pressing urge to make a choice immediately.
       He tosses it into the air. 
       As it spins, he asks you to choose which side of the coin you want it to land on.`,
        ]);
    }
    //methode dat een foto genaamd poort uit de file images retourneert, voor deze kamer
    public images(): string[] {
        return ["poort"];
    }
    //methode die een foto genaamd map uit de file images retourneert, voor deze kamer
    public image(): string[] {
        return ["map4"];
    }
    public audio(): string {
        return "assets/audio/rooms/lakeside.mp3";
    }
    /*methode die een lijst van 'GameObject'-instansties retourneert die in deze kamer bevinden.
    Het retourneert 'this' wat deze kamer inhoudt*/
    public objects(): GameObject[] {
        return [this];
    }
    /* methode die de actie-instanties retourneert die beschikbaar zijn in deze kamer. 
    examineActie en de CustomACtion om de speler interactie met de kamer te bieden */
    public actions(): Action[] {
        return [
            new ExamineAction(),
            new CustomAction("kop", "Heads", false),
            new CustomAction("munt", "Tails", false),
        ];
    }
    /* methode die een aangepaste actie mogelijk maakt op basis van de gegeven alias
    verwacht een alias en een lijst met GameObject */
    public custom(alias: string, _gameObjects: GameObject[] | undefined): ActionResult | undefined {
        //  Als de alias kopt is, geeft de resulataat weer dat je naar de kamer ThroneRoom geleid wordt
        if (alias === "kop") {
            const room: ThroneRoom = new ThroneRoom();
            // update de huidige sessie van de speler naar de alias van de troonkamer
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }
        // Als de alias munt is, geeft de resultaat weer dat je naar de backdoorRoom geleid wordt
        if (alias === "munt") {
            const room: BackDoorRoom = new BackDoorRoom();
            // update de huidige sessie van de speler naar de alias van de troonkamer
            getPlayerSession().currentRoom = room.alias;
            return room.examine();
        }

        return undefined;
    }
}
