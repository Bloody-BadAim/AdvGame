import { ActionResult } from "../base/actionResults/ActionResult";
import { TalkActionResult } from "../base/actionResults/TalkActionResult";
import { TextActionResult } from "../base/actionResults/TextActionResult";
import { Examine, ExamineActionAlias } from "../base/actions/ExamineAction";
import { TalkChoiceAction } from "../base/actions/TalkAction";
import { Character } from "../base/gameObjects/Character";
import { getPlayerSession } from "../instances";
import { GameOverRoom } from "../rooms/gameOver";
import { LakeSideRoom } from "../rooms/lakeSideRoom";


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
            return new TextActionResult(["The king grabs your ass"]);
        } 
        if (choiceId === 2) {
            return new TextActionResult(["You start a fist fight with the king and end up kissing"]);
        }
        if (choiceId === 3) {
            // Provide options for rock, paper, and scissors
            return new TalkActionResult(this, ["We are going to play a game of Rock-Paper-Scissors untill one of us wins. Choose your move:"], [
                new TalkChoiceAction(RPSChoice.Rock, "Rock"), 
                new TalkChoiceAction(RPSChoice.Paper, "Paper"),
                new TalkChoiceAction(RPSChoice.Scissors, "Scissors")
            ]);
        }
        if (choiceId === RPSChoice.Rock || choiceId === RPSChoice.Paper || choiceId === RPSChoice.Scissors) {
            // Player has chosen rock, paper, or scissors
            return this.playRPS(choiceId as RPSChoice);
        }
    
        // Handle the case where the player wants to play a game
        return new TalkActionResult(this, ["hallo schatje ik heb je gemist"], [
            new TalkChoiceAction(1, "kiss the king"), 
            new TalkChoiceAction(2, "punch the king"),
            new TalkChoiceAction(3, "Play a game")
        ]);
    }

    private playRPS(userChoice: RPSChoice): ActionResult {
        // Simulate the game against the computer
        const computerChoice: RPSChoice = [RPSChoice.Rock, RPSChoice.Paper, RPSChoice.Scissors][Math.floor(Math.random() * 3)];
        let resultMessage: string;
    
        if (userChoice === computerChoice) {
            resultMessage = "It's a tie! Let's play again.";
        } else if ((userChoice === RPSChoice.Rock && computerChoice === RPSChoice.Scissors) || 
                   (userChoice === RPSChoice.Paper && computerChoice === RPSChoice.Rock) || 
                   (userChoice === RPSChoice.Scissors && computerChoice === RPSChoice.Paper)) {
            resultMessage = "You win!";

            const room = new LakeSideRoom();
            getPlayerSession().currentRoom = room.alias;
            room.examine();
        } else {
            // Default message in case of loss
            resultMessage = "You lose!";
            
            const room = new GameOverRoom();
            getPlayerSession().currentRoom = room.alias;
            room.examine();
        }
    
        return new TextActionResult([`You chose ${RPSChoice[userChoice]}, the king chose ${RPSChoice[computerChoice]}. ${resultMessage}`]);
    }
    
    
}