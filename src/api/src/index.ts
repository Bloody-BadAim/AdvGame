<<<<<<< HEAD
import express, { Express } from "express";
import { config } from "dotenv";
import cors from "cors";
import { router } from "./routes";
export const app: Express = express();

config();
config({ path: ".env.local", override: true });

app.use(cors());
app.use(express.json());

app.use("/", router);

const port: number = (process.env.PORT || 8080) as number;

app.listen(port, () => {
    console.log(`API is running on http://localhost:${port}`);
});
=======
import express, { Express } from "express";
import { config } from "dotenv";
import cors from "cors";
import { router } from "./routes";
export const app: Express = express();

config();
config({ path: ".env.local", override: true });

app.use(cors());
app.use(express.json());

app.use("/", router);

const port: number = (process.env.PORT || 8080) as number;

app.listen(port, () => {
    console.log(`API is running on http://localhost:${port}`);
});
>>>>>>> 6fd6ae89f6d1200fd370f294683dabfcca1b5b26
