import { LitElement, TemplateResult, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js";

/**
 * Input component that can be used for text input.
 */
 
@customElement("input-component")
export class InputComponent extends LitElement {
    @property({type: String}) public label: string = "";
    @state() public type: string = "text";
    @state() public name: string = "";
    @state() public value: string = "";
    @state() public min: string = "";
    @state() public step: string = "";
 
   
    /**
     * Add styling if necessary
     */
    public static styles = css`
    `;

    /**
     * Renders the input component based on the seleced type.
     */
 
    public render(): TemplateResult {
        return html`
            <label>${this.label}:
                ${this.type === "textarea"
                    ? html`<textarea name="${this.name}" .value="${this.value}" @input="${this.handleInput}"></textarea>`
                    : html`<input type:string="${this.type}" name="${this.name}" .value="${this.value}" min="${this.min}" step:string="${this.step}" @input="${this.handleInput}" />`}
            </label>
        `;
    }
 
    /**
     * Handles the input event and dispatches a custom event with this updated value.
     * @param event The input event
     */
    private handleInput(event: Event): void {
        const target: HTMLInputElement | HTMLTextAreaElement = event.target as HTMLInputElement | HTMLTextAreaElement;
        this.value = target.value;
        this.dispatchEvent(new CustomEvent("value-changed", { detail: this.value, bubbles: true, composed: true }));
    }
}