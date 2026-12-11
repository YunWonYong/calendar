import type { ComponentType } from "react";

import type { OpenGlobalOverlayOptions } from "@/domains/global/overlay/globalOverlayType";

export const ALERT_DIALOG_TYPE = {
    WARNING: "WARNING",
    NORMAL: "NORMAL",
    CONFIRM: "CONFIRM",
    NOTI: "NOTI",
} as const;

export type AlertDialogType = typeof ALERT_DIALOG_TYPE[keyof typeof ALERT_DIALOG_TYPE];

export type UserGlobalAlertDialogParams = {
    type: AlertDialogType;
};

export type AlertDialogProps<T> = {
    data: T;
};

export type AlertDialogContentType<T> = ComponentType<AlertDialogProps<T>>;

export type OpenAlertFunctionOptions = {
    useCloseButton?: boolean;
} & OpenGlobalOverlayOptions;

export type OpenAlertFunction = 
    <T, > (Content: AlertDialogContentType<T>, data: T, type: AlertDialogType, options?: OpenAlertFunctionOptions) => void;