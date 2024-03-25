<<<<<<< HEAD
export type GameState = {
    roomAlias: string;
    roomTitle: string;
    roomImages: string[];
    text: string[];
    actions: ActionReference[];
    objects: GameObjectReference[];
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
=======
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
>>>>>>> 6fd6ae89f6d1200fd370f294683dabfcca1b5b26
