import type { ComponentType } from "react";

import type { OpenGlobalOverlayOptions } from "../../global/overlay/globalOverlayType";

export type ModalDialogOptions = { 
    useCloseButton?: boolean; 
} & OpenGlobalOverlayOptions;

export type ModalDialogContentPropsType<T> = {
    content: T;
};

export type ModalDialogContentType<T> = ComponentType<ModalDialogContentPropsType<T>>;