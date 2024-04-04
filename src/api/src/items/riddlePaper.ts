import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const RiddlePaperItemAlias: string = "riddlepaper";
export class RiddlePaperItem extends Item implements Examine {
    public constructor() {
        super(RiddlePaperItemAlias, ExamineActionAlias);
    }

    public name(): string {
        return "Papers";
    }

    public examine(): ActionResult | undefined {
        const papers: string[] = [
            "I speak without a mouth and hear without ears. I have no body, but I come alive with the wind. What am I?",
            "I'm lighter than a feather, yet even the strongest man cannot hold me for much long. What am I?",
            "I'm always hungry, I must always be fed. The finger I touch, will soon turn red. What am I?",
            "I have cities but no houses, forests but no trees, and rivers but no water. What am I?",
            "I have a head, a tail, but no body. What am I?",
            "I'm not alive, but I grow; I don't have lungs, but I need air; I don't have a mouth, but water kills me. What am I?",
            "I run smoother than any rhyme, I love to fall but cannot climb. What am I?",
        ];

        const randomIndex: number = Math.floor(Math.random() * papers.length);
        const selectedPaper: string = papers[randomIndex];

        return new TextActionResult([
            "You pick up a sheet of paper lying on the ground and glance at it. It contains a riddle, which reads as follows:",
            selectedPaper,
        ]);
    }
}
