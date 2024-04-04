import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const ThronePaintingItemAlias: string = "thronepainting";
export class ThronePaintingItem extends Item implements Examine {
    public constructor() {
        super(ThronePaintingItemAlias, ExamineActionAlias);
    }

    public name(): string {
        return "Paintings";
    }

    public examine(): ActionResult | undefined {
        const paintings: string[] = [
            "a regal portrayal of the monarch leading his army to victory, with banners unfurled and swords raised in celebration of conquest.",
            "an emblematic depiction of the kingdom's emblem, a majestic lion adorned with a golden crown, symbolizing royal strength and authority.",
            "a grandiose family portrait showcasing generations of kings and queens, their dignified countenances reflecting the glory of their lineage.",
            "a stirring portrayal of a knight defending the realm against a fearsome dragon, embodying the virtues of bravery and selflessness in the face of danger.",
            "a mystical depiction of knights embarking on a quest to retrieve a legendary artifact, their noble mission guided by honor, chivalry, and divine providence.",
            "a panoramic landscape painting capturing the beauty and prosperity of the realm, with lush forests, towering castles, and bustling towns showcasing the kingdom's wealth and magnificence.",
            "a solemn ceremony immortalized in paint, as the newly crowned monarch receives the blessings of clergy and nobles, marking the beginning of a new era of rule and prosperity.",
        ];

        const randomIndex: number = Math.floor(Math.random() * paintings.length);
        const selectedPainting: string = paintings[randomIndex];

        return new TextActionResult([
            "You turn your attention to one of the paintings, it's ",
            selectedPainting,
        ]);
    }
}
