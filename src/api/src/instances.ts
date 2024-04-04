import { GameObject } from "./base/gameObjects/GameObject";
import { Room } from "./base/gameObjects/Room";
import { getPlayerSessionFromContext, resetPlayerSessionInContext } from "./base/playerSessionMiddleware";
import { DwergCharacter, DwergcharacterAlias } from "./characters/DwergCharachter";
import { ExampleCharacter, ExampleCharacterAlias } from "./characters/ExampleCharacter";
import { KingCharacter, KingCharacterAlias } from "./characters/kingCharacter";
import { RiddleCharacterAlias, RiddlerCharacter } from "./characters/riddlerCharacter";
import { ExampleItem, ExampleItemAlias } from "./items/ExampleItem";
import { RiddleBookItem, RiddleBookItemAlias } from "./items/riddleBook";
import { RiddlePaperItem, RiddlePaperItemAlias } from "./items/riddlePaper";
import { ThroneBannerItem, ThroneBannerItemAlias } from "./items/throneBanner";
import { ThronePaintingItem, ThronePaintingItemAlias } from "./items/thronePainting";
import { GateCharacter, GatecharacterAlias } from "./characters/GateCharacter";
import { KeyItem, KeyItemAlias} from "./items/KeyItem";
import { BackDoorRoom, BackDoorRoomAlias } from "./rooms/BackDoorRoom";
import { DwergRoom, DwergRoomAlias } from "./rooms/DwergRoom";
import { ExampleRoom, ExampleRoomAlias } from "./rooms/ExampleRoom";
import { StartupRoom, StartupRoomAlias } from "./rooms/StartupRoom";
import { GameOverRoom, GameOverRoomAlias } from "./rooms/gameOver";
import { JungleRoom, JungleRoomAlias } from "./rooms/jungle";
import { kopmuntRoom, kopmuntRoomAlias } from "./rooms/kopmuntRoom";
import { LakeSideRoom, LakeSideRoomAlias } from "./rooms/lakeSideRoom";
import { RiddleRoom, RiddleRoomAlias } from "./rooms/riddleRoom";
import { ThroneRoom, ThroneRoomAlias } from "./rooms/throneRoom";
import { portRoom, portRoomAlias } from "./rooms/portRoom";
import { PlayerSession } from "./types";
import { AboutRoom, AboutRoomAlias } from "./rooms/aboutRoom";
import { EndGameRoom, EndGameRoomAlias } from "./rooms/endGame";

/**
 * Create a new player session object
 *
 * @returns New player session object
 */
export function createNewPlayerSession(): PlayerSession {
    return {
        currentRoom: "startup",
        inventory: [],
    };
}

/**
 * Get the player session from the current request
 *
 * @returns Player session from the current request
 */
export function getPlayerSession(): PlayerSession {
    return getPlayerSessionFromContext<PlayerSession>();
}

/**
 * Reset the player session
 */
export function resetPlayerSession(): void {
    resetPlayerSessionInContext(createNewPlayerSession);
}

/**
 * Get the instance of a room by its alias
 *
 * @param alias Alias of the room
 *
 * @returns Instance of the room
 */
export function getRoomByAlias(alias: string): Room | undefined {
    switch (alias) {
        case StartupRoomAlias:
            return new StartupRoom();

        case ExampleRoomAlias:
            return new ExampleRoom();

        case LakeSideRoomAlias:
            return new LakeSideRoom();

        case JungleRoomAlias:
            return new JungleRoom();
        
        case ThroneRoomAlias:
            return new ThroneRoom();
        
        case RiddleRoomAlias:
            return new RiddleRoom();
        
        case GameOverRoomAlias:
            return new GameOverRoom();

        case portRoomAlias:
            return new portRoom();

        case kopmuntRoomAlias:
            return new kopmuntRoom();

        case DwergRoomAlias:
            return new DwergRoom();

        case BackDoorRoomAlias:
            return new BackDoorRoom();
        
            case AboutRoomAlias:
                return new AboutRoom();

                case EndGameRoomAlias:
            return new EndGameRoom();
    }

    return undefined;
}

/**
 * Get the instance of a game object by its alias
 *
 * @param alias Alias of the game object
 *
 * @returns Instance of the game object
 */
export function getGameObjectByAlias(alias: string): GameObject | undefined {
    switch (alias) {
        case ExampleItemAlias:
            return new ExampleItem();

        case ExampleCharacterAlias:
            return new ExampleCharacter();

        case ThroneBannerItemAlias:
            return new ThroneBannerItem();

        case ThronePaintingItemAlias:
            return new ThronePaintingItem();

        case KingCharacterAlias:
            return new KingCharacter();

        case RiddleBookItemAlias:
            return new RiddleBookItem();

        case RiddlePaperItemAlias:
            return new RiddlePaperItem();

        case RiddleCharacterAlias:
            return new RiddlerCharacter();
        case KeyItemAlias:
            return new KeyItem();

        case DwergcharacterAlias:
            return new DwergCharacter();

        case GatecharacterAlias:
            return new GateCharacter();

        //NOTE: Fall back to rooms, since those are game objects too.
        default:
            return getRoomByAlias(alias);
    }
}

/**
 * Get a list of game objects instances by their alias
 *
 * @param alias List of game object aliases
 *
 * @returns List of game object instances
 */
export function getGameObjectsByAliases(objectAliases?: string[]): GameObject[] {
    return objectAliases?.map((e) => getGameObjectByAlias(e)!).filter((e) => e) || [];
}

/**
 * Get a list of game object instances based on the inventory of the current player session
 *
 * @returns List of game object instances
 */
export function getGameObjectsFromInventory(): GameObject[] {
    return getGameObjectsByAliases(getPlayerSession().inventory);
}
