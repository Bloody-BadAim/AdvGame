import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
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
            correctAnswer: "25π units", 
            wrongAnswers: ["15π units", "10π units"]
        },
        { 
            equation: "Solve for x: 4(x - 3) = 2(x + 5)", 
            correctAnswer: "x = 2", 
            wrongAnswers: ["x = -8", "x = 8"]
        },
        { 
            equation: "What is the value of 5!", 
            correctAnswer: "120", 
            wrongAnswers: ["5", "25"]
        },
        {
            equation: "If a rectangle has a length of 10 units and a width of 6 units, what is its perimeter?",
            correctAnswer: "32 units",
            wrongAnswers: ["6O units", "36 units"]
        },
        {
            equation: "If f(x) = 3x^2 - 5x + 2, what is f(2)?",
            correctAnswer: "6",
            wrongAnswers: ["2", "-6"]
        },
        {
            equation: "Solve for x: 2^(x + 1) = 16",
            correctAnswer: "3",
            wrongAnswers: ["2", "4"]
        }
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
            return new TextActionResult(["Even if you refrain from answering, I've already discerned your thoughts, and regrettably, it's an incorrect assumption; the correct answer is a cucumber! Anyway what is it you want from me?"]);
        } 
        if (choiceId === 2) {
            return new TalkActionResult(this, ["No no no you dirty minded silly goose, its a cucumber. What do you want from me?"], [
                new TalkChoiceAction(3, "Go to the king"),
                new TalkChoiceAction(4, "Another riddle")
            ]);
        }

        if (choiceId === 3) {
            const randomRiddle: EquationAnswerPair = this.getRandomRiddle();
            return new TalkActionResult(this, [`I won't allow you to reach the king until you solve one of my riddles. If you answer incorrectly, I'll end your life, but if you answer correctly, I'll permit you to proceed. ${randomRiddle.equation}`], [
                new TalkChoiceAction(5, randomRiddle.correctAnswer),
                new TalkChoiceAction(6, randomRiddle.wrongAnswers[0]),
                new TalkChoiceAction(7, randomRiddle.wrongAnswers[1])
            ]);
        }

        if (choiceId === 5) {
            const room: ThroneRoom = new ThroneRoom();

            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        if (choiceId === 6 || choiceId === 7) {
            const room: GameOverRoom = new GameOverRoom();

            getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }


    
        return new TalkActionResult(this, ["Greetings, I am Rizzler the Riddler and I have a riddle for you!", "What is long, hard and has cum in the middle? "], [
            new TalkChoiceAction(1, "<STAY SILENT>"), 
            new TalkChoiceAction(2, "A penis"),
        ]);
    }

    private getRandomRiddle(): EquationAnswerPair {
        const randomIndex: number = Math.floor(Math.random() * this.riddles.length);
        return this.riddles[randomIndex];
    }
}
