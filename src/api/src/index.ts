import express, { Express } from "express";
import { config } from "dotenv";
import cors from "cors";
import { router } from "./routes"; // Ensure this path matches where you define your router

export const app: Express = express();

config();
config({ path: ".env.local", override: true });

app.use(cors());
app.use(express.json());
app.use(router);

const port: number = parseInt(process.env.PORT as string, 10) || 8080;

app.listen(port, () => {
    console.log(`API is running on http://localhost:${port}`);
});


// function randomizeLetters(phrase: string): string {
//     const letters: string[] = phrase.replace(/\s+/g, "").split("");
//     for (let i: number = letters.length - 1; i > 0; i--) {
//       const j: number = Math.floor(Math.random() * (i + 1));
//       [letters[i], letters[j]] = [letters[j], letters[i]];
//     }
//     return letters.join("");
// }

// const phrase: string = "labyrinth";
// const randomizedLetters: string = randomizeLetters(phrase);
// console.log(randomizedLetters);
