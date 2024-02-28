import { Router } from "express";

export const router: Router = Router();

router.post("/GameObject/add", (req, res) => {
    console.log(req.body);
    res.status(204).send();
});