import { Router } from "express";
import { GameObjectController } from "./controllers/gameObjectController";
const router: Router = Router();
const gameObjectController:any = new GameObjectController();


router.post("/gameobject/add",gameObjectController.addGameObject.bind(gameObjectController));




// router.post("/gameobject/add", async (req: Request, res: Response) => {
//     const { alias, name, description, type, price, hp } = req.body;

//     if (!alias || !name || !description || !type) {
//         console.log("Error: The required fields must not be empty.");
//         return res.status(400).send("The required fields must not be empty.");
//     }

//     if (type === "Item" && (price === undefined || price === 0 || price === "")) {
//         console.log('Error: The "price" field must not be empty for an Item.');
//         return res.status(400).send('The "price" field must not be empty for an Item.');
//     }

//     if (type === "Character" && (hp === undefined || hp === 0 || hp === "")) {
//         console.log('Error: The "hp" field must not be empty for a Character.');
//         return res.status(400).send('The "hp" field must not be empty for a Character.');
//     }

//     console.log("Received data:", req.body);
//     return res.status(204).send();
// });



