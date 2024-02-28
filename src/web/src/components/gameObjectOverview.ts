import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { fetchAllGameObjects, deleteGameObjectById, updateGameObject } from "../services/routeService";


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

    public static styles = css`
        table {
            width: 100%;
            border-collapse: collapse;
        }
        th, td {
            border: 1px solid black;
            padding: 8px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
        }
        input, select {
            padding: 8px;
            margin: 4px 0;
            display: block;
        }
    `;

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

    // Render row normally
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

  
    private toggleEdit(id: number, isEditing: boolean): void {
        this.gameObjects = this.gameObjects.map(obj => obj.id === id ? { ...obj, isEditing } : obj);
    }

    public async deleteGameObject(id: number): Promise<void> {
        if (!confirm("Are you sure you want to delete this GameObject?")) return;
        const success: boolean = await deleteGameObjectById(id);
        if (success) {
            this.gameObjects = this.gameObjects.filter(obj => obj.id !== id);
        } else {
            console.error("Failed to delete GameObject");
        }
    }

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
            await this.fetchGameObjects(); // Refresh the list
        } else {
            console.error("Failed to save changes for GameObject");
        }
    }

    public async fetchGameObjects(): Promise<void> {
        this.gameObjects = await fetchAllGameObjects();
        this.gameObjects.forEach(obj => obj.isEditing = false);
    }

    public connectedCallback(): void {
        super.connectedCallback();
        void this.fetchGameObjects();
    }
}
