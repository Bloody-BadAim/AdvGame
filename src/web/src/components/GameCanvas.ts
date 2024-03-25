<<<<<<< HEAD
import { ActionReference, GameObjectReference, GameState } from "@shared/types";
import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement } from "lit/decorators.js";
import { getState, performAction } from "../services/routeService";

@customElement("game-canvas")
export class GameCanvas extends LitElement {
    public static styles = css`
        .game {
            height: 100%;
            display: grid;
            grid-template-columns: 1fr;
            grid-template-rows: auto auto 1fr auto;
            grid-column-gap: 0px;
            grid-row-gap: 0px;
        }

        .title {
            text-align: center;
            margin-top: 10px;
        }

        .header {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex-grow: 1;
            position: relative;
            margin-top: 10px;
        }

        .header img {
            width: 100%;
            height: auto;
            image-rendering: pixelated;
        }

        .header img:nth-child(n + 2) {
            position: absolute;
        }

        .content {
            flex-grow: 1;
            overflow: auto;
            margin-top: 10px;
            padding: 0 10px;
        }

        .content p {
            margin: 0 0 10px 0;
        }

        .content p:last-of-type {
            margin: 0;
        }

        .footer {
            border-radius: 10px 10px 0 0;
            background-color: #52478b;
            border: 1px solid #332c57;
            margin-top: 10px;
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
            background-color: #7f6ed7;
            border: 1px solid #332c57;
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
    `;

    private roomTitle?: string;
    private roomImages?: string[];
    private contentText?: string[];
    private actionButtons?: ActionReference[];
    private gameObjectButtons?: GameObjectReference[];

    private selectedActionButton?: ActionReference;
    private selectedGameObjectButtons: Set<GameObjectReference> = new Set<GameObjectReference>();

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
    }

    private async handleClickAction(button: ActionReference): Promise<void> {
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

    private renderContent(): TemplateResult {
        return html`<div class="content">${this.contentText?.map((text) => html`<p>${text}</p>`)}</div>`;
    }

    private renderFooter(): TemplateResult {
        return html`
            <div class="footer">
                <div class="buttons">
                    <div>
                        ${this.actionButtons?.map(
                            (button) => html`<a
                                class="button ${this.selectedActionButton === button ? "active" : ""}"
                                @click=${(): void => void this.handleClickAction(button)}
                                >${button.label}</a
                            >`
                        )}
                    </div>
                    <div>
                        ${this.selectedActionButton
                            ? this.gameObjectButtons?.map(
                                  (button) => html`<a
                                      class="button ${this.selectedGameObjectButtons.has(button)
                                          ? "active"
                                          : ""}"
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
=======
import { ActionReference, GameObjectReference, GameState } from "@shared/types";
import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { getState, performAction } from "../services/routeService";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { RoughEase, ExpoScaleEase, SlowMo } from "gsap/EasePack";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Draggable } from "gsap/Draggable";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { EaselPlugin } from "gsap/EaselPlugin";
import { PixiPlugin } from "gsap/PixiPlugin";
import { TextPlugin } from "gsap/TextPlugin";


gsap.registerPlugin(Flip, ScrollTrigger, Observer, ScrollToPlugin, Draggable, MotionPathPlugin, EaselPlugin, PixiPlugin, TextPlugin, RoughEase, ExpoScaleEase, SlowMo, CustomEase);

@customElement("game-canvas")
export class GameCanvas extends LitElement {
    @state() private hasTitleAnimated = false;

    public static styles = css`
     .footer .button.disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
}
   .game {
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
    background-color: #364a7c;
    height: 20px;
    border: 2px solid #755fc5;
    border-radius: 0 0 10px 10px;
    width:100%;
}

.header {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    height: 350px;
}

.header img {
    max-width: calc(100% - 15%);
    max-height: 90%;
    width: auto;
    height: auto;
    display: block;
    margin: 8px auto;
}

.content {
    flex-grow: 1;
    margin-top: 2px;
    padding: 0 10px;
    overflow:wrap;
    margin-left: 20px;
    display: inline-block;
}

.content p {
            margin: 0 0 1px 0;
            overflow:wrap;
            padding-left:20px;
        }

.footer {
    border-radius: 10px 10px 0 0;
    background-color: #364a7c;
    border: 1px solid #6b56d2;
    display: flex;
    height: auto;
    width:auto;
    overflow:wrap;
    flex-direction: column;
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

.footer .button:hover {
    background-color: #332c57;
}

.sidebar {
    position: fixed;
    height: 100%;
    width: 16%;
    left: 0;
    top: 0;
    background: #364a7c;
    border: 5px solid #755fc5;
    border-radius: 0px 20px 0px 20px;
    padding: 4px;
    word-wrap: break-word;
    overflow-wrap: break-word;
    white-space: normal;
}

.sidebar img {
    max-width: 70%;
    height: auto;
    display: block;
    margin: 10px auto;
}

.map img {
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    display: block;
    margin: 0 auto;
    border: 4px solid #755fc5;
    margin-top: 8px;
   
}

.map {
    margin-top: 20px;
    position: relative;
    padding-right: 8px;
}

.pointer {
    position: absolute;
    display:block;
    top: 0;
    left: 0;
    width: 20px;
    height: 35px;
    transform: translate(-50%, -50%) scale(1);
}
@media (max-width: 1300px) {
    .sidebar {
        width: 20%;
    }
    
    .header,
    .footer,
    .content {
        padding-left: 20%; /* Adjust padding to match sidebar width */
    }
    .title{
        padding-left: 10%;
    }

    .pointer {
        transform: translate(-50%, -50%) scale(0.8);
    }
}
/* Adjust pointer and sidebar sizes on smaller screens */
@media (max-width: 998px) {
    .sidebar {
        width: 30%;
    }
    
    .header,
    .footer,
    .content {
        padding-left: 40%; /* Adjust padding to match sidebar width */
    }
    .title{
        padding-left: 20%;
    }

    .pointer {
        transform: translate(-50%, -50%) scale(0.12);
    }
}

@media (max-width: 480px) {
    .sidebar {
        width: 40%;
    }
   
    .header,
    .footer,
    .content {
        padding-left: 40%;
    }
    .title{
        padding-left: 20%;
    }

    .pointer {
        transform: translate(-50%, -50%) scale(0.6);
    }
}


    `;
    private pointerInitialPosition = { x: 0, y: 0 };
    private roomTitle?: string;
    private roomImages?: string[];
    private mapImages?: string[];
    public contentText?: string[] | undefined;
    private actionButtons?: ActionReference[];
    private gameObjectButtons?: GameObjectReference[];

    private selectedActionButton?: ActionReference;
    private selectedGameObjectButtons: Set<GameObjectReference> = new Set<GameObjectReference>();

    private displayedText: string[] = [];
    private isTextDisplaying = false;
    private gameState: GameState | undefined;

    public connectedCallback(): void {
        super.connectedCallback();

        void this.refreshState();
    }

    private async refreshState(): Promise<void> {
        try {
            const state: GameState = await getState();
            if (state) {
                this.updateState(state);
            } else {
                console.error("Received null or undefined state from getState().");
            }
        } catch (error) {
            console.error("Error fetching game state:", error);
        }
    }


    private updateState(state: GameState): void {
        if (this.gameState?.pointerPosition && state.pointerPosition) {
            this.animatePointerToNewPosition(state.pointerPosition);
        }
        //Reset the component
        this.gameState = state;
        this.requestUpdate();
        this.roomTitle = state.roomTitle;
        this.roomImages = state.roomImages;
        this.mapImages = state.mapImages;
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
    private animatePointerToNewPosition(newPosition: { x: number, y: number }): void {
        const pointerElement: Element | null | undefined = this.shadowRoot?.querySelector(".pointer");
        if (pointerElement) {
            gsap.fromTo(pointerElement, {
                x: this.pointerInitialPosition.x,
                y: this.pointerInitialPosition.y
            }, {
                x: newPosition.x,
                y: newPosition.y,
                duration: 2,
                ease: "power2.out",
                onComplete: () => {
                    this.pointerInitialPosition = { ...newPosition };
                }
            });
        }
    }
    public displayText(text: string, paragraphIndex: number): void {
        if (this.isTextDisplaying || !this.contentText) {
            return;
        }

        this.isTextDisplaying = true;
        this.requestUpdate();
        const display: any = (index: number) => {
            if (index < text.length) {
                this.displayedText[paragraphIndex] += text[index];
                this.requestUpdate();
                setTimeout(() => display(index + 1), 5);
            } else {
                this.isTextDisplaying = false;
                this.requestUpdate();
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


    public updated(changedProperties: Map<PropertyKey, unknown>): void {
        super.updated(changedProperties);
        if (changedProperties.has("roomTitle")) {
            this.animateTitle();
          }
        // If the title hasn't animated yet and it exists, animate it
        if (!this.hasTitleAnimated && this.roomTitle) {
            this.animateTitle();
            this.hasTitleAnimated = true; // Set the flag so it doesn't animate again
          }
        if (changedProperties.has("gameState")) {
            console.log("Game state updated:", this.gameState);
            if (this.gameState && this.gameState.pointerPosition) {
                this.updatePointerPosition(this.gameState.pointerPosition);
            } else {
                console.error("GameState or pointerPosition is undefined.");
            }
        }
    }
    private animateTitle(): void {
        const titleElement: Element | null | undefined = this.shadowRoot?.querySelector(".title");
        if (titleElement) {
          gsap.from(titleElement, {
            opacity: 0,
            y: -20, // Start the animation from 20 pixels above its starting position
            duration: 0.5, // The animation should take 0.5 seconds
            ease: "power2.out", // Use a slight easing for smoothness
            onComplete: () => {
              // No need to log every time, but this is where you could handle something after the animation
            }
          });
        }
      }
    private updatePointerPosition(newPosition: { x: number, y: number }): void {
        console.log("Pointer will move to:", newPosition);
        this.animatePointerToNewPosition(newPosition);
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

        const pointerPosition: { x: number, y: number } = this.gameState?.pointerPosition || { x: 0, y: 0 };
        return html`
            <div class="game">
                <div class="sidebar">
                ${this.roomImages?.map(() => html`<img src="/assets/img/rooms/logo.png"/>`)}
                <div class="map">
                ${this.mapImages?.map((url) => html`<img src="/assets/img/rooms/${url}.png" />`)}
                <svg class="pointer" style="transform: translate(${pointerPosition.x}px, ${pointerPosition.y}px);" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 166">
                <path d="M48.4399 98.3639L45 97.854V101.331V148.462V149.546L45.6931 150.38L53.9507 160.312L53.951 160.312C55.5348 162.216 57.8961 163 60.0019
                 163C62.1076 163 64.4689 162.216 66.0527 
                160.312L66.0535 160.311L74.3073 150.379L75 149.546V148.462V101.331V97.854L71.5601 98.3639C67.7881 98.923 63.9351 99.2519 60 99.2519C56.0649 
                99.2519 52.2119 98.923 48.4399 98.3639ZM60 3C29.1707 3 3 23.1512 3 49.3133C3 75.4755 29.1707 95.6267 60 95.6267C90.8293 95.6267 117 75.4755
                 117 49.3133C117 23.1512 90.8293 3 60 3ZM60 25.8598C44.9367 25.8598 31.5085 35.787 31.5 49.3005C31.4886 49.3316 31.4455 49.411 31.3039 49.5246C31.056 
                 49.7233 30.6042 49.9228 30 49.9228C29.3958 49.9228 28.944 49.7233 28.6961 49.5246C28.5545 49.411 28.5114 49.3316 28.5 49.3006C28.5088 36.2875 41.9912
                  24.6409 60 24.6409C60.6042 24.6409 61.056 24.8404 61.3039 25.0392C61.429 25.1395 61.4772 25.2132 61.4946 25.2504C61.4772 25.2876 61.429 25.3612 61.3039 
                  25.4616C61.056 25.6604 60.6042 25.8598 60 25.8598ZM31.5034 49.2861C31.5039 49.2862 31.5035 49.2905 31.5006 49.2988C31.5015 49.2901 31.5029 49.286 31.5034 
                  49.2861ZM28.4966 49.2861C28.4971 49.286 28.4985 49.2901 28.4994 49.2988C28.4965 49.2905 28.4961 49.2862 28.4966 49.2861ZM61.5035 25.2776C61.503 25.2779 61.5015
                   25.2738 61.5006 25.265C61.5035 25.273 61.5039 25.2774 61.5035 25.2776ZM61.5006 25.2358C61.5015 25.2271 61.5029 25.223 61.5034 25.2231C61.5039 25.2232 61.5035 25.2276 61.5006 25.2358Z"
                 fill="#FF0202" stroke="white" stroke-width="5"/>
                        </svg>
                    </div>
                </div>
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

>>>>>>> 6fd6ae89f6d1200fd370f294683dabfcca1b5b26
