import { ActionResult } from "../base/actionResults/ActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { Item } from "../base/gameObjects/Item";

export const ThroneBannerItemAlias: string = "thronebanner";
export class ThroneBannerItem extends Item implements Examine {
    public constructor() {
        super(ThroneBannerItemAlias, ExamineActionAlias);
    }

    public name(): string {
        return "Banners";
    }

    public examine(): ActionResult | undefined {
        const banners: string[] = [
            "By the sword we prosper",
            "Faith, Valor, Victory",
            "In the name of honour and glory",
            "For King and Country",
            "With God's Grace, We Conquer",
            "Honour Above All",
        ];

        const randomIndex: number = Math.floor(Math.random() * banners.length);
        const selectedBanner: string = banners[randomIndex];

        return new TextActionResult([
            "You glance at one of the banners adorning the walls, you notice it proudly bears the title:",
            selectedBanner,
        ]);
    }
}
