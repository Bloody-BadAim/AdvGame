// // import { Request, Response } from "express";
// // import { getConnection } from "../services/databaseService";
// // import { GameObjectFormResult } from "@shared/gameObjectFormResult";


// // export class GameObjectController {
// //     public async addGameObject(req: Request, res: Response): Promise<void> {
// //         const { alias, name, description, type, price, hp }: GameObjectFormResult = req.body;

// //         let connection: any = null;
// //         try {
// //             connection = await getConnection();
// //             await connection.beginTransaction();

// //             const gameObjectInsertSql: string = "INSERT INTO GameObject (alias, name, description) VALUES (?, ?, ?)";
// //             const gameObjectInsertResult: any = await connection.execute((gameObjectInsertSql), alias, name, description);

// //             const objectId: number = gameObjectInsertResult.insertId;

// //             if (type === "Item") {
// //                 const itemInsertSql: string = "INSERT INTO Item (id, price) VALUES (?, ?)";
// //                 await connection.execute((itemInsertSql), objectId, price);
// //             } else if (type === "Character") {
// //                 const characterInsertSql: string = "INSERT INTO Character (id, hp) VALUES (?, ?)";
// //                 await connection.execute((characterInsertSql), objectId, hp);
// //             }

// //             await connection.commit();
// //             res.status(204).send();
// //         } catch (error) {
// //             console.error("Failed to add GameObject:", error);
// //             res.status(500).send("Failed to add GameObject.");
// //             if (connection) {
// //                 await connection.rollback();
// //                 await connection.release();
// //             }
// //         }
// //     }
// // }
import { Request, Response } from "express";
import { getConnection } from "../services/databaseService";
import { GameObjectFormResult } from "@shared/gameObjectFormResult";

export class GameObjectController {

    public async addGameObject(req: Request, res: Response): Promise<void> {
        const { alias, name, description, type, price, hp }: GameObjectFormResult = req.body;

        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();

            // Check if GameObject with the same alias already exists
            const checkAliasSql: string = "SELECT COUNT(*) AS count FROM gameobject WHERE alias = ?";
            const [aliasCheckResult]: any = await connection.execute(checkAliasSql, [alias]);
            if (aliasCheckResult[0].count > 0) {
                throw new Error("GameObject with this alias already exists.");
            }

            const gameObjectInsertSql: string = "INSERT INTO gameobject (alias, name, description) VALUES (?, ?, ?)";
            const [gameObjectInsertResult]: any = await connection.execute(gameObjectInsertSql, [alias, name, description]);
            const objectId: number = gameObjectInsertResult.insertId;

            // Based on the type, insert into the respective table
            switch (type) {
                case "Item":
                    const itemInsertSql: string = "INSERT INTO item (id, price) VALUES (?, ?)";
                    await connection.execute(itemInsertSql, [objectId, price]);
                    break;
                    case "Character":
                        const characterInsertSql: string = "INSERT INTO `character` (id, hp) VALUES (?, ?)";
                        await connection.execute(characterInsertSql, [objectId, hp]);
                        break;
                case "Room":
                    // Assuming Room does not require additional attributes besides ID
                    const roomInsertSql: string = "INSERT INTO Room (id) VALUES (?)";
                    await connection.execute(roomInsertSql, [objectId]);
                    break;
                default:
                    throw new Error("Invalid type specified.");
            }

            await connection.commit();
            res.status(204).send();
        } catch (error) {
            console.error("Failed to add GameObject:", error);
            res.status(500).send("Failed to add GameObject.");
            if (connection) {
                await connection.rollback();
                await connection.release();
            }
        }
    }

    public async updateGameObjectDetails(req: Request, res: Response): Promise<void> {
        const { alias, type, price, hp }: GameObjectFormResult = req.body;

        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();

            const findGameObjectSql:string = "SELECT id FROM gameobject WHERE alias = ?";
            const [gameObjectResult] = await connection.execute(findGameObjectSql, [alias]);
            if (gameObjectResult.length === 0) {
                throw new Error("GameObject not found.");
            }
            const objectId:number = gameObjectResult[0].id;

            switch (type) {
                case "Item":
                    const upsertItemSql:string = "INSERT INTO item (id, price) VALUES (?, ?) ON DUPLICATE KEY UPDATE price = VALUES(price)";
                    await connection.execute(upsertItemSql, [objectId, price]);
                    break;
                case "Character":
                    const upsertCharacterSql:string = "INSERT INTO `character` (id, hp) VALUES (?, ?) ON DUPLICATE KEY UPDATE hp = VALUES(hp)";
                    await connection.execute(upsertCharacterSql, [objectId, hp]);
                    break;
                    case "Room":
                        const roomInsertSql: string = "INSERT INTO room (id) VALUES (?)ON DUPLICATE KEY UPDATE id = VALUES(id)";
                        await connection.execute(roomInsertSql, [objectId]);
                        break;
                default:
                    throw new Error("Invalid type specified.");
            }

            await connection.commit();
            res.status(204).send();
        } catch (error) {
            console.error("Failed to update GameObject details:", error);
            if (connection) {
                await connection.rollback();
            }
            res.status(500).send("Failed to update GameObject details.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    public async fetchAllGameObjects(_req: Request, res: Response): Promise<void> {
        let connection: any = null;
        try {
            connection = await getConnection();
            const fetchAllSql: string = "SELECT * FROM gameobject";
            const [gameObjects]: any = await connection.execute(fetchAllSql);
    
            res.status(200).json(gameObjects);
        } catch (error) {
            console.error("Failed to fetch GameObjects:", error);
            res.status(500).send("Failed to fetch GameObjects.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    public async deleteGameObject(req: Request, res: Response): Promise<void> {
        const { id } = req.params; // Assuming you're sending the ID as a URL parameter
    
        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();
    
            const deleteSql: string = "DELETE FROM gameobject WHERE id = ?";
            await connection.execute(deleteSql, [id]);
    
            await connection.commit();
            res.status(204).send();
        } catch (error) {
            console.error("Failed to delete GameObject:", error);
            res.status(500).send("Failed to delete GameObject.");
            if (connection) {
                await connection.rollback();
                await connection.release();
            }
        }
    }

    public async updateGameObject(req: Request, res: Response): Promise<void> {
        const { id, alias, name, description } = req.body;
        const parameters: any[] = [alias, name, description, id].map(param => param === undefined ? null : param);
    
        let connection: any = null;
        try {
            connection = await getConnection();
            const updateSql: string = "UPDATE gameobject SET alias = ?, name = ?, description = ? WHERE id = ?";
            await connection.execute(updateSql, parameters);
            res.status(200).send({ message: "GameObject updated successfully" });
        } catch (error) {
            console.error("Failed to update GameObject:", error);
            res.status(500).send("Failed to update GameObject.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    
    
}
