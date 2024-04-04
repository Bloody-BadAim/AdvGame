import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const RiddleBookItemAlias: string = "riddlebook";
export class RiddleBookItem extends Item implements Examine {
    public constructor() {
        super(RiddleBookItemAlias, ExamineActionAlias);
    }

    public name(): string {
        return "Books";
    }

    public examine(): ActionResult | undefined {
        const books: string[] = [
            "Mysteries and the Medieval Mind",
            "The Labyrinth of Lore",
            "A Quest for Wisdom",
            "Puzzling Parchments",
            "Echoes of Camelot",
            "The Lost Scrolls of Avalon",
            "The Jester's Japes",
            "Wisdom of the Ages",
        ];

        const randomIndex: number = Math.floor(Math.random() * books.length);
        const selectedBook: string = books[randomIndex];

        return new TextActionResult([
            "You cast your eyes upon one of the books scattered across the room, noticing its title:",
            selectedBook,
        ]);
    }
}
