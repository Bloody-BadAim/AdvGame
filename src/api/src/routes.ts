import { Router } from "express";
import { GameObjectController } from "./controllers/gameObjectController";
 /**
  * Create an instance of the router.
  * Create an instance of the GameObjectController.
  * Define routes and ind controller methods to route handlers.
  * Export the router for use in application.
  */
const router: Router = Router();
const gameObjectController:any = new GameObjectController();
 
router.post("/gameobject/add", gameObjectController.addGameObject.bind(gameObjectController));
router.post("/gameobject/update-details", gameObjectController.updateGameObjectDetails.bind(gameObjectController));
router.get("/gameobjects", gameObjectController.fetchAllGameObjects.bind(gameObjectController));
router.delete("/gameobject/:id", gameObjectController.deleteGameObject.bind(gameObjectController));
router.post("/gameobject/update", gameObjectController.updateGameObject.bind(gameObjectController));
 
 



export { router };
 


