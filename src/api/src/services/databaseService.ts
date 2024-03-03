import { PoolConnection, Pool, createPool, Connection } from "mysql2/promise";
import { ResultSetHeader } from "mysql2";

let connectionPool: Pool;

export function getConnection(): Promise<PoolConnection> {
    if (!connectionPool) {
        connectionPool = createPool({
            host: process.env.DB_HOST!,
            port: parseInt(process.env.DB_PORT!),
            database: process.env.DB_DATABASE!,
            user: process.env.DB_USER!,
            password: process.env.DB_PASSWORD!,
            connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT!),
        });
    }

    return connectionPool.getConnection();
}

export async function queryDatabase<T = any>(
    connection: Connection,
    query: string,
    ...values: any[]
): Promise<T> {
    const queryResult: any = await connection.query(query, values);

    return queryResult[0] as T;
}

async function saveGameObject(gameObject: any) {
    try {
        // Verbinding maken met de MySQL-server
        const connection = await getConnection();
        console.log("Connected to the database.");

        // Een GameObject invoegen in de database
        const gameObjectInsertQuery = "INSERT INTO gameobject (name, description) VALUES (?, ?)";
        const gameObjectInsertResult = await queryDatabase<ResultSetHeader>(
            connection,
            gameObjectInsertQuery,
            [gameObject.name, gameObject.description]
        );
        console.log("Inserted GameObject into the database.");

        // Het gegenereerde id ophalen van het ingevoegde GameObject
        const gameObjectId = gameObjectInsertResult.insertId;

        // Afhankelijk van het type, een Room, Item of Character invoegen in de database
        switch (gameObject.type) {
            case "Room":
                const roomInsertQuery = "INSERT INTO rooms (gameobject_id) VALUES (?)";
                await queryDatabase<ResultSetHeader>(
                    connection,
                    roomInsertQuery,
                    [gameObjectId]
                );
                console.log("Inserted Room into the database.");
                break;
            case "Item":
                const itemInsertQuery = "INSERT INTO items (gameobject_id, price) VALUES (?, ?)";
                await queryDatabase<ResultSetHeader>(
                    connection,
                    itemInsertQuery,
                    [gameObjectId, gameObject.price]
                );
                console.log("Inserted Item into the database.");
                break;
            case "Character":
                const characterInsertQuery = "INSERT INTO characters (gameobject_id, hp) VALUES (?, ?)";
                await queryDatabase<ResultSetHeader>(
                    connection,
                    characterInsertQuery,
                    [gameObjectId, gameObject.hp]
                );
                console.log("Inserted Character into the database.");
                break;
            default:
                throw new Error("Unknown GameObject type");
        }

        // Verbinding vrijgeven
        connection.release();
        console.log("Connection released.");
    } catch (error) {
        console.error("An error occurred:", error);
        // Hier kun je de HTTP-statuscode instellen op 400 en de response beëindigen
        // Bijvoorbeeld: res.status(400).end();
    }
}


// Voorbeeldgebruik
const sampleGameObject = {
    name: "Sample Object",
    description: "A sample object for testing",
    type: "Room", // "Room", "Item", of "Character"
    price: 10, // Optioneel voor "Item"
    hp: 100 // Optioneel voor "Character"
};

saveGameObject(sampleGameObject);