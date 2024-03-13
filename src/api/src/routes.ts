import { Router, Request, Response } from "express";
import asyncHandler from "express-async-handler";
import { getConnection, queryDatabase, PoolConnection } from "./services/databaseService";

export const router: Router = Router();

// Post information into database
router.post("/gameobject/add", asyncHandler(async (req: Request, res: Response) => {
    const { alias, name, description, type, price, hp } = req.body;

    // Validate fields
    if (!alias || !name || !description || !type) {
        return res.status(400).json({ error: "Alias, name, description, and type are required." });
    }

    
        const connection: PoolConnection = await getConnection();
        try {
            await connection.beginTransaction();

        // Save into GameObject
        const gameObjectQuery: string = `INSERT INTO gameobject (alias, name, description) VALUES ('${alias}', '${name}', '${description}' )`;
        const gameObjectResult: any = await queryDatabase(connection, gameObjectQuery, [alias, name, description]);


        
    if (gameObjectResult && gameObjectResult.insertId) {
        const gameObjectId: any = gameObjectResult.insertId;

        // Save type
        switch (type) {
            case "room":
                const roomQuery: string = `INSERT INTO room (id) VALUES ('${gameObjectId}')`;
                await queryDatabase(connection, roomQuery, [gameObjectId]);
                break;
            case "item":
                const itemQuery: string = `INSERT INTO item (id, price) VALUES ('${gameObjectId}', '${price}')`;
                await queryDatabase(connection, itemQuery, [gameObjectId, price]);
                break;
            case "character":
                const characterQuery: string = `INSERT INTO \`character\` (id, hp) VALUES ('${gameObjectId}', '${hp}')`;
                await queryDatabase(connection, characterQuery, [gameObjectId, hp]);
                break;
            default:
                throw new Error("Invalid type");
        }

        await connection.commit(); 
        res.status(204).send();
    } else {
        throw new Error("Failed to insert into gameobject");
    }
} catch (error) {
    console.error("Error:", error);
    await connection.rollback(); 
    res.status(400).json({ error: "An error occurred while saving to the database." });
} finally {
    connection.release();
}
})); 
