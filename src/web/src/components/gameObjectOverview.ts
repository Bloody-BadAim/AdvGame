import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";

interface GameObject {
    alias: string;
    name: string;
    description: string;
    type: string;
    // Include any other properties that GameObject may have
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
    `;

    public render(): TemplateResult {
        return html`
            <table>
                <thead>
                    <tr>
                        <th>Alias</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.gameObjects.map(obj => html`
                        <tr>
                            <td>${obj.alias}</td>
                            <td>${obj.name}</td>
                            <td>${obj.description}</td>
                            <td>${obj.type}</td>
                        </tr>
                    `)}
                </tbody>
            </table>
        `;
    }

    public connectedCallback(): void {
        super.connectedCallback();
        void this.fetchGameObjects();
    }

    public async fetchGameObjects(): Promise<void> {
        try {
            const response: Response = await fetch("/gameobjects");
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            this.gameObjects = await response.json();
        } catch (error) {
            console.error("Could not fetch game objects:", error);
        }
    }
}
