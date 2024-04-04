import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession, resetPlayerSession } from "../instances";
import { GameOverRoom } from "../rooms/gameOver";
import { ThroneRoom } from "../rooms/throneRoom";

export const RiddleCharacterAlias: string = "riddler";

interface EquationAnswerPair {
    equation: string;
    correctAnswer: string;
    wrongAnswers: string[];
}

export class RiddlerCharacter extends Character implements Examine {
    private riddles: EquationAnswerPair[] = [
        {
            equation: "If a circle has a radius of 5 units, what is its circumference?",
            correctAnswer: "10π units",
            wrongAnswers: ["15π units", "25π units"],
        },
        {
            equation: "Solve for x: 4(x - 3) = 2(x + 5)",
            correctAnswer: "x = 11",
            wrongAnswers: ["x = -8", "x = 8"],
        },
        {
            equation: "What is the value of 5!?",
            correctAnswer: "120",
            wrongAnswers: ["5", "25"],
        },
        {
            equation:
                "If a rectangle has a length of 10 units and a width of 6 units, what is its perimeter?",
            correctAnswer: "32 units",
            wrongAnswers: ["6O units", "36 units"],
        },
        {
            equation: "If f(x) = 3x^2 - 5x + 2, what is f(2)?",
            correctAnswer: "4",
            wrongAnswers: ["2", "6"],
        },
        {
            equation: "Solve for x: 2^(x + 1) = 16",
            correctAnswer: "3",
            wrongAnswers: ["2", "4"],
        },
    ];

    public constructor() {
        super(RiddleCharacterAlias, ExamineActionAlias);
    }

    public name(): string {
        return "Riddler";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The Riddler is anxiously scribbling in one his notebooks."]);
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "The doorway you entered through has been locked from the outside, compelling you to solve the riddle.",
                ],
                [new TalkChoiceAction(3, "Solve Riddle")]
            );
        }

        if (choiceId === 2 || choiceId === 3) {
            const randomRiddle: EquationAnswerPair = this.getRandomRiddle();
            return new TalkActionResult(
                this,
                [`The riddle goes like this: ${randomRiddle.equation}`],
                [
                    new TalkChoiceAction(5, randomRiddle.correctAnswer),
                    new TalkChoiceAction(6, randomRiddle.wrongAnswers[0]),
                    new TalkChoiceAction(7, randomRiddle.wrongAnswers[1]),
                ]
            );
        }
        if (choiceId === 5) {
            return new TalkActionResult(
                this,
                ["You solved the riddle, now proceed to the throneroom"],
                [new TalkChoiceAction(8, "Go to Throneroom")]
            );
        }

        if (choiceId === 8) {
            const room: ThroneRoom = new ThroneRoom();

            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        if (choiceId === 6 || choiceId === 7) {
            const room: GameOverRoom = new GameOverRoom();

            getPlayerSession().currentRoom = room.alias;
            resetPlayerSession();

            return room.examine();
        }

        return new TalkActionResult(
            this,
            [
                "You've been summoned to solve this riddle. If you provide the correct answer, I will grant you passage through the doors to your king. However, should you fail, your life will be the price for this mistake.",
            ],
            [new TalkChoiceAction(1, "Leave the Riddler"), new TalkChoiceAction(2, "Solve Riddle")]
        );
    }

    private getRandomRiddle(): EquationAnswerPair {
        const randomIndex: number = Math.floor(Math.random() * this.riddles.length);
        return this.riddles[randomIndex];
    }
}
