export type GameState = {
    roomAlias: string;
    roomTitle: string;
    roomImages: string[];
    mapImages:string[];
    text: string[];
    actions: ActionReference[];
    objects: GameObjectReference[];
    pointerPosition?: { x: number; y: number };
};

export type GameObjectReference = {
    alias: string;
    name: string;
};

export type ActionReference = {
    alias: string;
    label: string;
    needsObject: boolean;
};

export type PerformActionRequest = {
    action: string;
    objects?: string[];
};
