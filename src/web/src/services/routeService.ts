import { GameObjectFormResult } from "@shared/gameObjectFormResult";
 
 /**
  * Function that updates the details of a game object.
  * @param formData - The data repesenting the updated game object details.
  * @returns A promise that resolves to a boolean indicating either succes or error.
  */
 
export async function updateGameObjectDetails(formData: GameObjectFormResult): Promise<boolean> {
    try {
        const response: Response = await fetch(`${viteConfiguration.API_URL}gameobject/update-details`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });
 
        if (response.ok) {
            return true;
        } else {
            console.error("Failed to update game object details", await response.text(), response.status);
            return false;
        }
    } catch (error) {
        console.error("Error updating game object details:", error);
        return false;
    }
}

/**
 * Function to add a new game object.
 * @param formData - The data representing the new game object.
 * @returns A promise that resolves to a boolean indicating either succes or error.
 */
 
 
export async function addGameObject(formData: GameObjectFormResult): Promise<boolean> {
    try {
        const response: Response = await fetch(`${viteConfiguration.API_URL}gameobject/add`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });
   
        if (response.ok) {
            return true;
        } else {
            console.error("Failed to add game object", await response.text(), response.status);
            return false;
        }
    } catch (error) {
        console.error("Error adding game object:", error);
        return false;
    }
 
   
}
 
/**
 * Function that fetches all game objects.
 * @returns A promise that resolves to an array of game objects.
 */
 
export async function fetchAllGameObjects(): Promise<any[]> {
    try {
        const response: Response = await fetch(`${viteConfiguration.API_URL}gameobjects`);
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }
        return await response.json();
    } catch (error) {
        console.error("Could not fetch game objects:", error);
        return [];
    }
}

/**
 * Function to delete a game object by id.
 * @param id The id of the game object to delete.
 * @returns A promise that resolves to a boolean indicating either succes or error.
 */
 
export async function deleteGameObjectById(id: number): Promise<boolean> {
    try {
        const response : Response= await fetch(`${viteConfiguration.API_URL}gameobject/${id}`, {
            method: "DELETE",
        });
        return response.ok;
    } catch (error) {
        console.error("Error deleting GameObject:", error);
        return false;
    }
}

/**
 * Function that updates a game object.
 * @param formData - The data representing the updated game object.
 * @returns A promise that resolves to a boolean indicating either succes or error.
 */
 
export async function updateGameObject(formData:any): Promise<boolean> {
    try {
        const response: Response = await fetch(`${viteConfiguration.API_URL}gameobject/update`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });
 
        return response.ok;
    } catch (error) {
        console.error("Error updating game object:", error);
        return false;
    }
}