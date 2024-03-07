import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import "./inputComponent";
import { GameObjectFormResult } from "@shared/gameObjectFormResult";
import { addGameObject } from "../services/routeService";

/**
 * Form to add game object.
 */
@customElement("gameobject-form")
export class GameObjectForm extends LitElement {
    @state() private selectedType: string = "Item";
    @state() private alias: string = "";
    @state() private name: string = "";
    @state() private description: string = "";
    @state() private price: number = 0;
    @state() private hp: number = 0;
    @state() private isSuccess: boolean | null = null;
    @state() private errorMessage: string | null = null;
/**
 * Add styling for the message.
 */
   
   public static styles = css`
        :host {
            font-size: 17px;
            font-weight: bold;
        }
        .hidden {
            display: none;
        }
        .success {
            color: green;
        }
        .error {
            color: red;
        }
    `;
    /**
     * Renders the component.
     */

    public render(): TemplateResult {
        return html`
            <!-- Success message -->
            ${this.isSuccess !== null && this.isSuccess ? html`<div class="success">Success!</div>` : ""}
            <!-- Error message -->
            ${this.isSuccess !== null && !this.isSuccess && this.errorMessage ? html`<div class="error">${this.errorMessage}</div>` : ""}

            <form id="gameObjectForm">
                <input-component label="Alias" name="alias" @value-changed="${(e: CustomEvent): string => this.alias = e.detail}"></input-component>
                <input-component label="Name" name="name" @value-changed="${(e: CustomEvent): string => this.name = e.detail}"></input-component>
                <input-component label="Description" name="description" type="textarea" @value-changed="${(e: CustomEvent): string => this.description = e.detail}"></input-component>
               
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

    /**
     * Handles the change of of the selected dropdown.
     * @param event - The change event(Item, Room, Character).
     */
    public handleTypeChange(event: Event): void {
        const select: HTMLSelectElement = event.target as HTMLSelectElement;
        this.selectedType = select.value;
    }

    /**
     * Handles the submission of the form.
     */
    public async handleSubmit(): Promise<void> {
        const formData: GameObjectFormResult = {
            alias: this.alias,
            name: this.name,
            description: this.description,
            type: this.selectedType,
            price: this.selectedType === "Item" ? this.price : undefined,
            hp: this.selectedType === "Character" ? this.hp : undefined,
        };

        try {
            this.isSuccess = await addGameObject(formData);
            if (!this.isSuccess) {
                this.errorMessage = "Error! Failed to add GameObject.";
            }
        } catch (error) {
            console.error("An error occurred while communicating with the API:", error);
            this.isSuccess = false;
            this.errorMessage = "Error! Failed to communicate with the server.";
        }
    }
}



