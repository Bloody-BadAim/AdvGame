import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import "./inputComponent";
import { GameObjectFormResult } from "@shared/gameObjectFormResult";
import { addGameObject, updateGameObjectDetails } from "../services/routeService"; // Assume updateGameObjectDetails is a method you will implement

@customElement("gameobject-form")
export class GameObjectForm extends LitElement {
    @state() private selectedType: string = "Item";
    @state() private alias: string = "";
    @state() private name: string = "";
    @state() private description: string = "";
    @state() private price: number = 0;
    @state() private hp: number = 0;
    @state() private message: string = "";
    @state() private isSuccess: boolean | null = null;
    @state() private operationMode: "create" | "update" = "create"; // New state for operation mode

    public static styles = css`
        .hidden {
            display: none;
        }
        .message-success {
            color: green;
        }
        .message-error {
            color: red;
        }
    `;

    public render(): TemplateResult {
        return html`
          ${this.isSuccess !== null ? html`
            <div class=${this.isSuccess ? "message-success" : "message-error"}>
                ${this.message}
            </div>
          ` : ""}
            <form id="gameObjectForm">
                <div>
                    <label>Operation Mode:</label>
                    <select @change="${this.handleOperationModeChange}">
                        <option value="create" ?selected="${this.operationMode === "create"}">Create New GameObject</option>
                        <option value="update" ?selected="${this.operationMode === "update"}">Update Existing GameObject</option>
                    </select>
                </div>
                <input-component label="Alias" name="alias" @value-changed="${(e: CustomEvent):string => this.alias = e.detail}"></input-component>
                <input-component label="Name" name="name" @value-changed="${(e: CustomEvent):string => this.name = e.detail}"></input-component>
                <input-component label="Description" name="description" type="textarea" @value-changed="${(e: CustomEvent):string => this.description = e.detail}"></input-component>
                
                <label>Type:
                    <select @change="${this.handleTypeChange}" name="type">
                        <option value="Item" ?selected="${this.selectedType === "Item"}">Item</option>
                        <option value="Room" ?selected="${this.selectedType === "Room"}">Room</option>
                        <option value="Character" ?selected="${this.selectedType === "Character"}">Character</option>
                    </select>
                </label>
                
                <input-component label="Price" name="price" type="number" min="0" step="0.01" .value="${this.price.toString()}" class="${this.selectedType === "Item" ? "" : "hidden"}" @value-changed="${(e: CustomEvent):number => this.price = Number(e.detail)}"></input-component>
                <input-component label="HP" name="hp" type="number" min="0" step="1" .value="${this.hp.toString()}" class="${this.selectedType === "Character" ? "" : "hidden"}" @value-changed="${(e: CustomEvent):number => this.hp = Number(e.detail)}"></input-component>
                
                <button type="button" @click="${this.handleSubmit}">Add ${this.selectedType}</button>
            </form>
        `;
    }

    private handleOperationModeChange(event: Event): void {
        const select: HTMLSelectElement = event.target as HTMLSelectElement;
        this.operationMode = select.value as "create" | "update";
    }

    public handleTypeChange(event: Event): void {
        const select: HTMLSelectElement = event.target as HTMLSelectElement;
        this.selectedType = select.value;
    }

    public handleSubmit(): void {
        const formData: GameObjectFormResult = {
            alias: this.alias,
            name: this.name,
            description: this.description,
            type: this.selectedType,
            price: this.selectedType === "Item" ? this.price : undefined,
            hp: this.selectedType === "Character" ? this.hp : undefined,
        };

        // Choose the function based on the operation mode
        const operationFunction:any = this.operationMode === "create" ? addGameObject : updateGameObjectDetails;

        operationFunction(formData).then((success: any) => {
            if (success) {
                this.message = `${this.operationMode === "create" ? "Creating" : "Updating"} the game object was successful`;
                this.isSuccess = true;
            } else {
                this.message = "Error! Make sure all fields are filled correctly.";
                this.isSuccess = false;
            }
        }).catch((error: any) => {
            console.error("An error occurred while communicating with the API:", error);
            this.message = "An error occurred. Please try again.";
            this.isSuccess = false;
        });
    }
}
