import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { fetchAllGameObjects, deleteGameObjectById, updateGameObject } from "../services/routeService";
 
/**
 * Displays a table of game objects with the ability to delete and edit them.
 */
 
interface GameObject {
    id: number;
    alias: string;
    name: string;
    description: string;
    isEditing?: boolean;
}
 
@customElement("gameobject-overview")
export class GameObjectOverview extends LitElement {
    @state() private gameObjects: GameObject[] = [];
 
    /**
     * Styles for the table.
     */

    public static styles = css`
        table {
            width: 100%;
            border-collapse: collapse;
            border: solid black 3px;
            margin-top: 12px;
        }
        th, td {
            border: 1px solid black;
            padding: 8px;
            text-align: center
         
        }
        th {
            background-color: #f2f2f2;
            text-align: left;
            font-weight: bold;
        }
        input, select {
            padding: 8px;
            margin: 4px 0;
            display: block;
        }
    `;
 
    /**
    * Renders the template of the compontent (Table Headers).
    */

    public render(): TemplateResult {
        return html`
            <table>
                <thead>
                    <tr>
                        <th>Alias</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.gameObjects.map(obj => html`
                        <tr>
                            ${obj.isEditing ? this.renderEditRow(obj) : this.renderNormalRow(obj)}
                        </tr>
                    `)}
                </tbody>
            </table>
        `;
    }
 
    /**
     * Renders a normal row for a game object.
     * @param obj - The game object to render
     */

    private renderNormalRow(obj: GameObject): TemplateResult {
        return html`
            <td>${obj.alias}</td>
            <td>${obj.name}</td>
            <td>${obj.description}</td>
            <td>
                <button @click="${(): Promise<void> => this.deleteGameObject(obj.id)}">Delete</button>
                <button @click="${(): void => this.toggleEdit(obj.id, true)}">Edit</button>
            </td>
        `;
    }

    /**
     * Renders an edit row for each game object.
     * @param obj - The game object to render. 
     */
 
    private renderEditRow(obj: GameObject): TemplateResult {
        return html`
            <td><input .value="${obj.alias}" @input="${(e: Event): string => obj.alias = (e.target as HTMLInputElement).value}"></td>
            <td><input .value="${obj.name}" @input="${(e: Event): string => obj.name = (e.target as HTMLInputElement).value}"></td>
            <td><input .value="${obj.description}" @input="${(e: Event) : string=> obj.description = (e.target as HTMLInputElement).value}"></td>
            <td>
                <button @click="${() : Promise<void>=> this.saveGameObject(obj)}">Save</button>
                <button @click="${() : void=> this.toggleEdit(obj.id, false)}">Cancel</button>
            </td>
        `;
    }
 
 
    /**
     * Toggle the edit moder for each game object.
     * @param id - The id of the game object.
     * @param isEditing Indicates whtether to enter edit mode.
     */

    private toggleEdit(id: number, isEditing: boolean): void {
        this.gameObjects = this.gameObjects.map(obj => obj.id === id ? { ...obj, isEditing } : obj);
    }
 
    /**
     * Deletes a game object.
     * @param id - The id of the game object to delete.
     */

    public async deleteGameObject(id: number): Promise<void> {
        if (!confirm("Are you sure you want to delete this GameObject?")) return;
        const success: boolean = await deleteGameObjectById(id);
        if (success) {
            this.gameObjects = this.gameObjects.filter(obj => obj.id !== id);
        } else {
            console.error("Failed to delete GameObject");
        }
    }
 
    /**
     * Saves changes made to a game object.
     * @param gameObject - The game object to save.
     */

    public async saveGameObject(gameObject: GameObject): Promise<void> {
        const formData:GameObject = {
            id: gameObject.id,
            alias: gameObject.alias,
            name: gameObject.name,
            description: gameObject.description,
        };
   
        const success:boolean = await updateGameObject(formData);
        if (success) {
            this.toggleEdit(gameObject.id, false);
            await this.fetchGameObjects();
        } else {
            console.error("Failed to save changes for GameObject");
        }
    }
 
    /**
     * Fetch game objects from the server.
     */

    public async fetchGameObjects(): Promise<void> {
        this.gameObjects = await fetchAllGameObjects();
        this.gameObjects.forEach(obj => obj.isEditing = false);
    }
 
    /**
     * Method called when the element is added to the DOM. 
     */

    public connectedCallback(): void {
        super.connectedCallback();
        void this.fetchGameObjects();
    }
}