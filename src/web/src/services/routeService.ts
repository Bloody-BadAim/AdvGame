import { GameObjectFormResult } from "@shared/gameObjectFormResult";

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
            // Log or inspect the response for more details
            console.error("Failed to update game object details", await response.text(), response.status);
            return false;
        }
    } catch (error) {
        console.error("Error updating game object details:", error);
        return false;
    }
}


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

export async function updateGameObject(formData: any): Promise<boolean> { // Replace 'any' with your actual type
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