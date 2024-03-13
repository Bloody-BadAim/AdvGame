// import { html, LitElement, nothing, TemplateResult } from "lit";
// import { customElement, property } from "lit/decorators.js";

import { css, html, LitElement, TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";
import { GameObjectFormResult } from "/Users/Amina/The.Game/kuudeexuutee72/src/shared/GameObjectFormResult";
import { addGameObject } from "../services/routeService";

@customElement("gameobject-form")
export class GameObjectForm extends LitElement {

    private selectedType: string = "";
    private formResult: GameObjectFormResult = {
        alias: "",
        name: "",
        description: "",
        type: "",
    };

    public render(): TemplateResult<1> {
        return html`
            <p>Hello world!</p>
            <div class="container">
            <label for="alias">Alias of the GameObject:</label><br>
            <input type="text" id="alias" name="alias" style=" width: 400px; height: 30px;"><br><br>
    
            <label for="name">Name of the GameObject:</label><br>
            <input type="text" id="name" name="name" style=" width: 400px; height: 30px;"><br><br>
    
            <label for="description">Description of the GameObject:</label><br>
            <textarea id="description" name="description" rows="6" cols="47"></textarea><br><br>

            <label for="objectType">Select Object Type:</label> <br>
            <select id="objectType" @change="${this.handleTypeChange.bind(this)}">
              <option value="room">Room</option>
              <option value="item">Item</option>
              <option value="character">Character</option>
            </select>
            <br>

            <div id="priceField" style="display: none;">
                <label for="price">Price:</label>
                <input type="number" id="price" step="0.01" min="0">
            </div>

            <div id="hpField" style="display: none;">
                <label for="hp">HP:</label>
                <input type="number" id="hp" step="1" min="0">
            </div>
            <br>

            <button @click="${this.handleAddButtonClick}" style=" width: 80px; height: 40px;" >Add ${this.selectedType}</button>
            </div>
        `;
    }

    private handleTypeChange(event: Event): void {
        const target: HTMLSelectElement = event.target as HTMLSelectElement;
        this.selectedType = target.value;
        const button: HTMLButtonElement | null = this.shadowRoot!.querySelector("button");
    
        if (button) {
            button.textContent = `Add ${this.selectedType}`;
        }
    
        const priceField: HTMLDivElement | null = this.shadowRoot!.getElementById("priceField") as HTMLDivElement | null; 
        const hpField: HTMLDivElement | null = this.shadowRoot!.getElementById("hpField") as HTMLDivElement | null; 
    
        if (this.selectedType === "item") {
            priceField?.setAttribute("style", "display: block;");
            hpField?.setAttribute("style", "display: none;");
        } else if (this.selectedType === "character") {
            hpField?.setAttribute("style", "display: block;");
            priceField?.setAttribute("style", "display: none;");
        } else {
            priceField?.setAttribute("style", "display: none;");
            hpField?.setAttribute("style", "display: none;");
        }
    }
    

    private async handleAddButtonClick(): Promise<void> {
        const aliasInput: HTMLInputElement = this.shadowRoot!.getElementById("alias") as HTMLInputElement;
        const nameInput: HTMLInputElement = this.shadowRoot!.getElementById("name") as HTMLInputElement;
        const descriptionInput: HTMLTextAreaElement = this.shadowRoot!.getElementById("description") as HTMLTextAreaElement;
        const priceInput: HTMLInputElement = this.shadowRoot!.getElementById("price") as HTMLInputElement;
        const hpInput: HTMLInputElement = this.shadowRoot!.getElementById("hp") as HTMLInputElement;
    
        this.formResult.alias = aliasInput.value;
        this.formResult.name = nameInput.value;
        this.formResult.description = descriptionInput.value;
        this.formResult.type = this.selectedType;
        
        if (this.selectedType === "item") {
            let priceString: string = priceInput.value.trim();
            
            priceString = priceString.replace(/[^0-9.]/g, "");   
            priceString = priceString.replace(/^0+/, "");       
            priceString = priceString.replace(".", "");
            priceString = priceString.replace(/(\d)(?=(\d{2})+(?!\d))/g, "$1.");
            priceInput.value = priceString;
            
            const price: number = parseFloat(priceString);
            if (isNaN(price) || price < 0) {
                alert("Price can't be a negative amount");
                return;
            }
            this.formResult.price = price;
        } else if (this.selectedType === "character") {
            const hp: number = parseInt(hpInput.value, 10);
            if (hp < 0 || isNaN(hp) || !Number.isInteger(hp)) {
                alert("The amount of Health Points need to be a round number");
                return;
            }
            this.formResult.hp = hp;
        }
    
        // console.log(this.formResult);
        try {
            const success: boolean = await addGameObject(this.formResult);

            if (success) {
                this.renderSuccessMessage();
            } else {
                this.renderErrorMessage();
            }
        } catch (error) {
            console.error("Error adding GameObject", error);
            this.renderErrorMessage();
        }
    }

    private renderSuccessMessage(): void {
        const message: HTMLDivElement = document.createElement("div");
        message.textContent = "The adding of the GameObject is succesful!";
        message.classList.add("success-message");
        this.shadowRoot?.insertBefore(message, this.shadowRoot?.firstElementChild);
    }

    private renderErrorMessage(): void {
        const message: HTMLDivElement = document.createElement("div");
        message.textContent = "The adding of the GameObject is not succesful";
        message.classList.add("error-message");
        this.shadowRoot?.insertBefore(message, this.shadowRoot?.firstElementChild);
    }

    // style with lit
    public static styles = css`
    
        .container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: ;
        }
        
        .success-message {
            color: green;
        }

        .error-message {
            color: red;
        }


    `;
}


  