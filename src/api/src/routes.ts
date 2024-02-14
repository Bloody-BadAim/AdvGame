import { Router } from "express";
 
export const router: Router = Router();
 
router.get("/", (req, res) => {
    res.json({
        hello: "world",
    });
});
 
router.post("/gameobject/add", (req, res) => {
        const { alias, name, description, type, price, hp } = req.body;

        // Validate required fields
        if (!alias || !name || !description || !type) {
            return res.status(400).send("Alias, name, description, and type are required.");
        }

        // Validate 'price' for 'Item' type
        if (type === "Item" && (price === null || price === undefined)) {
            return res.status(400).send("Price is required for items.");
        }

        // Validate 'hp' for 'Character' type
        if (type === "Character" && (hp === null || hp === undefined)) {
            return res.status(400).send("HP is required for characters.");
        }

        // If validation passes
        console.log(req.body);
        res.status(204).send();
    });
 