import { ActionReference, GameObjectReference, GameState } from "@shared/types";
import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement } from "lit/decorators.js";
import { getState, performAction } from "../services/routeService";

@customElement("game-canvas")
export class GameCanvas extends LitElement {


    public static styles = css`
        .game {
            height: 80%;
            display: flex;
            grid-template-columns: 1fr;
            grid-template-rows: auto auto 1fr auto;
            grid-column-gap: 0px;
            grid-row-gap: 0px;
            flex-direction: column;
            justify-content: space-between;
            height: 100%;
        }

        .title {
            text-align: center;
            margin-top: 10px;
        }

        .header {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    margin-top: 10px;
    height: 400px; /* Set a fixed height for the header */
}

.header img {
    max-width: 100%;
    max-height: 100%;
    width: auto; 
    height: auto; 
    image-rendering: pixelated;
}

.header img:nth-child(n + 2) {
    position: absolute;
}


        .content {
            flex-grow: 1;
            margin-top: 1px;
            padding: 0 10px;
        }

        .content p {
            margin: 0 0 1px 0;
        }

        .content p:last-of-type {
            margin: 0;
        }

        .footer {
            border-radius: 10px 10px 0 0;
            background-color: #0d1f5a;
            border: 1px solid #2a00fe;
            display: flex;
            height: 105px;
        }

        .footer .buttons {
            display: flex;
    flex-direction: column;
    overflow: auto;
    padding: 10px 10px 0 10px;
        }

        .footer .button {
            background-color: #664fd5;
            border: 1px solid #2b00ff;
            padding: 5px 10px;
            margin: 0 0 10px 10px;
            text-transform: uppercase;
            cursor: pointer;
            display: inline-block;
            user-select: none;
        }

        .footer .button.active,
        .footer .button:hover {
            background-color: #332c57;
        }
        .disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
    `;

    private roomTitle?: string;
    private roomImages?: string[];
    public contentText?: string[]| undefined;
    private actionButtons?: ActionReference[];
    private gameObjectButtons?: GameObjectReference[];

    private selectedActionButton?: ActionReference;
    private selectedGameObjectButtons: Set<GameObjectReference> = new Set<GameObjectReference>();

     private displayedText: string[] = [];
     private isTextDisplaying = false;

    public connectedCallback(): void {
        super.connectedCallback();

        void this.refreshState();
    }

    private async refreshState(): Promise<void> {
        const state: GameState = await getState();

        this.updateState(state);
    }

    private updateState(state: GameState): void {
        //Reset the component
        this.roomTitle = state.roomTitle;
        this.roomImages = state.roomImages;
        this.contentText = state.text;
        this.actionButtons = state.actions;
        this.gameObjectButtons = state.objects;

        this.selectedActionButton = undefined;
        this.selectedGameObjectButtons.clear();
        

        this.requestUpdate();

        this.displayedText = this.contentText.map(() => "");
        this.contentText.forEach((text, index) => {
            if (!this.isTextDisplaying) {
                this.displayText(text, index);
            }
        });
    }

    public displayText(text: string, paragraphIndex: number): void {
        if (this.isTextDisplaying || !this.contentText) {
            return;
        }
    
        this.isTextDisplaying = true;
        const display:any = (index: number) => {
            if (index < text.length) {
                this.displayedText[paragraphIndex] += text[index];
                this.requestUpdate();
                setTimeout(() => display(index + 1), 10);
            } else {
                this.isTextDisplaying = false;
                if (paragraphIndex < (this.contentText?.length ?? 0) - 1) {
                    this.displayText(this.contentText![paragraphIndex + 1], paragraphIndex + 1);
                }
            }
        };
    
        display(0);
    }

    private async handleClickAction(button: ActionReference): Promise<void> {
        if (this.isTextDisplaying) {
            return;
        }
    
        if (button.needsObject) {
            this.selectedActionButton = button;
            this.selectedGameObjectButtons.clear();
    
            this.requestUpdate();
        } else {
            const state: any = await performAction(button.alias);
    
            if (state === undefined) {
                return;
            }
    
            this.updateState(state);
        }
    }

    private async handleClickObject(button: GameObjectReference): Promise<void> {
        if (!this.selectedActionButton) {
            return;
        }

        this.selectedGameObjectButtons.add(button);

        const state: GameState | undefined = await performAction(
            this.selectedActionButton.alias,
            [...this.selectedGameObjectButtons].map((e) => e.alias)
        );

        if (this.selectedGameObjectButtons.size >= 2) {
            this.selectedActionButton = undefined;
            this.selectedGameObjectButtons.clear();
        }

        this.requestUpdate();

        if (state === undefined) {
            return;
        }

        this.updateState(state);
    }

    protected render(): TemplateResult {
        return html`
            <div class="game">
                ${this.renderTitle()} ${this.renderHeader()} ${this.renderContent()} ${this.renderFooter()}
            </div>
        `;
    }

    private renderTitle(): TemplateResult {
        if (this.roomTitle) {
            return html`<div class="title">${this.roomTitle}</div>`;
        }

        return html`${nothing}`;
    }

    private renderHeader(): TemplateResult {
        if (this.roomImages && this.roomImages.length > 0) {
            return html`
                <div class="header">
                    ${this.roomImages?.map((url) => html`<img src="/assets/img/rooms/${url}.png" />`)}
                </div>
            `;
        }

        return html`${nothing}`;
    }

    public renderContent(): TemplateResult {
        return html`<div class="content">${this.displayedText.map((text) => html`<p>${text}</p>`)}</div>`;
    }

    private renderFooter(): TemplateResult {
        return html`
            <div class="footer">
                <div class="buttons">
                    <div>
                        ${this.actionButtons?.map(
                            (button) => html`<a
                                class="button ${this.selectedActionButton === button ? "active" : ""} ${this.isTextDisplaying ? "disabled" : ""}"
                                @click=${(): void => void this.handleClickAction(button)}
                                >${button.label}</a
                            >`
                        )}
                    </div>
                    <div>
                        ${this.selectedActionButton
                            ? this.gameObjectButtons?.map(
                                  (button) => html`<a
                                      class="button ${this.selectedGameObjectButtons.has(button) ? "active" : ""} ${this.isTextDisplaying ? "disabled" : ""}"
                                      @click=${(): void => void this.handleClickObject(button)}
                                      >${button.name}</a
                                  >`
                              )
                            : nothing}
                    </div>
                </div>
            </div>
        `;
        }
    }

