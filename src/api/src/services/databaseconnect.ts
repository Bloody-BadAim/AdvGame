import { Request, Response } from "express";
import { getConnection } from "../services/databaseService";
import { GameObjectFormResult } from "@shared/GameObjectFormResult";

export class databaseconnect {

    public async addGameObject(req: Request, res: Response): Promise<void> {
        const { alias, name, description, type, price, hp }: GameObjectFormResult = req.body;

        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();

            const checkAliasSql: string = "SELECT COUNT(*) AS count FROM gameobject WHERE alias = ?";
            const [aliasCheckResult]: any = await connection.execute(checkAliasSql, [alias]);
            if (aliasCheckResult[0].count > 0) {
                throw new Error("GameObject with this alias already exists.");
            }

            const gameObjectInsertSql: string = "INSERT INTO gameobject (alias, name, description) VALUES (?, ?, ?)";
            const [gameObjectInsertResult]: any = await connection.execute(gameObjectInsertSql, [alias, name, description]);
            const objectId: number = gameObjectInsertResult.insertId;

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
}

