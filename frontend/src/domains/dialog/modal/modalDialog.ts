import type { ComponentType } from "react";

import type { OpenGlobalOverlayOptions } from "../../global/overlay/globalOverlayType";

export type ModalDialogOptions = { 
    useCloseButton?: boolean; 
} & OpenGlobalOverlayOptions;

export type ModalDialogContentPropsType<T> = {
    content: T;
};

export type ModalDialogContentType<T> = ComponentType<ModalDialogContentPropsType<T>>;


export const MODAL_DIALOG_PRESENTATION_TYPE = {
    DESKTOP: {
        BASIC: "basic",
        // FULL: "full",
        INHERIT: "inherit",
        FIT_CONTENT: "fit-content",
    } as const,
    MOBILE: {
        // FULL: "full",
        INHERIT: "inherit",
        // FULL_BOTTOM_SHEET: "full-bottom-sheet",
        BOTTOM_SHEET: "bottom-sheet",
        FIT_CONTENT: "fit-content",
    } as const,
} as const;

export type DesktopModalDialogPresentationType = typeof MODAL_DIALOG_PRESENTATION_TYPE.DESKTOP[keyof typeof MODAL_DIALOG_PRESENTATION_TYPE.DESKTOP];
export type MobileModalDialogPresentationType = typeof MODAL_DIALOG_PRESENTATION_TYPE.MOBILE[keyof typeof MODAL_DIALOG_PRESENTATION_TYPE.MOBILE];

export type ModalDialogPresentationType  = {
    desktop?: DesktopModalDialogPresentationType;
    mobile?: MobileModalDialogPresentationType;
};