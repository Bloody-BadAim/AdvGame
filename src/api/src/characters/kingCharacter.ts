import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
import { EndGameRoom } from "../rooms/endGame";
import { GameOverRoom } from "../rooms/gameOver";

export const KingCharacterAlias: string = "king";

enum RPSChoice {
    Rock = 10,
    Paper = 20,
    Scissors = 30,
}

export class KingCharacter extends Character implements Examine {
    public constructor() {
        super(KingCharacterAlias, ExamineActionAlias);
    }

    public name(): string {
        return "King";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["The King has patiently been waiting for your arrival."]);
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                ["I am indeed your father. Now, let us engage in this game to determine your destiny."],
                [new TalkChoiceAction(3, "Play the game")]
            );
        }

        if (choiceId === 2 || choiceId === 3) {
            // Provide options for rock, paper, and scissors
            return new TalkActionResult(
                this,
                [
                    "We are going to play a game of Rock-Paper-Scissors untill one of us wins. Choose your move:",
                ],
                [
                    new TalkChoiceAction(RPSChoice.Rock, "Rock"),
                    new TalkChoiceAction(RPSChoice.Paper, "Paper"),
                    new TalkChoiceAction(RPSChoice.Scissors, "Scissors"),
                ]
            );
        }
        if (choiceId === RPSChoice.Rock || choiceId === RPSChoice.Paper || choiceId === RPSChoice.Scissors) {
            // Player has chosen rock, paper, or scissors
            return this.playRPS(choiceId as RPSChoice);
        }

        // Handle the case where the player wants to play a game
        return new TalkActionResult(
            this,
            [
                `After enduring tremendous challenges, you have demonstrated unwavering loyalty and bravery. Now, the final test is but a game from your childhood. 
                If you win this game, your memories will be returned to you. Yes, I confess, I was the one who took your memories. 
                I needed to ensure that my heir, my son, was prepared to inherit and rule my kingdom. So, my son, are you ready? `,
            ],
            [new TalkChoiceAction(1, "Son?"), new TalkChoiceAction(2, "Play the game")]
        );
    }

    private playRPS(userChoice: RPSChoice): ActionResult {
        // Simulate the game against the computer
        const computerChoice: RPSChoice = [RPSChoice.Rock, RPSChoice.Paper, RPSChoice.Scissors][
            Math.floor(Math.random() * 3)
        ];
        let resultMessage: string;

        if (userChoice === computerChoice) {
            // If it's a tie, display the message and return to the RPS choices prompt
            resultMessage = "It's a tie! Let's play again.";
            return new TalkActionResult(this, [resultMessage], [
                new TalkChoiceAction(RPSChoice.Rock, "Rock"), 
                new TalkChoiceAction(RPSChoice.Paper, "Paper"),
                new TalkChoiceAction(RPSChoice.Scissors, "Scissors")
            ]);
        } else if ((userChoice === RPSChoice.Rock && computerChoice === RPSChoice.Scissors) || 
                   (userChoice === RPSChoice.Paper && computerChoice === RPSChoice.Rock) || 
                   (userChoice === RPSChoice.Scissors && computerChoice === RPSChoice.Paper)) {
            resultMessage = "You win!";
    
            const room: EndGameRoom = new EndGameRoom();
            getPlayerSession().currentRoom = room.alias;
            room.examine();
        } else {
            // Default message in case of loss
            resultMessage = "You lose!";
            
            const room: GameOverRoom = new GameOverRoom();
            getPlayerSession().currentRoom = room.alias;
            room.examine();
        }

        return new TextActionResult([
            `You chose ${RPSChoice[userChoice]}, the king chose ${RPSChoice[computerChoice]}. ${resultMessage},
            Congratulations on conquering the game! We sincerely appreciate your participation and thank you for playing. 
            Your dedication and skills have led you to this moment of victory, and we hope you enjoyed the journey as much 
            as we enjoyed creating it for you. Please vote for us and be a Game Changer.`,
        ]);
    }
    
    
    
}