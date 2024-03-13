import { GameObjectFormResult } from "/Users/Amina/The.Game/kuudeexuutee72/src/shared/GameObjectFormResult";

export async function addGameObject(gameObject: GameObjectFormResult): Promise<boolean> {
    try {
        const response: Response = await fetch(`${viteConfiguration.API_URL}gameobject/add`, {
            method: "post",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(gameObject),
        });
        if (response.ok) {
            return true;
        } else {
            return false;
        }
    } catch (error) {
        console.error("Error adding the GameObject", error);
        return false;
    }
}
