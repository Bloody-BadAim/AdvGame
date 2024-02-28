import { Router } from "express";
import { GameObjectController } from "./controllers/gameObjectController";

const router: Router = Router();
const gameObjectController:any = new GameObjectController();

router.post("/gameobject/add", gameObjectController.addGameObject.bind(gameObjectController));
router.post("/gameobject/update-details", gameObjectController.updateGameObjectDetails.bind(gameObjectController));


export { router };
