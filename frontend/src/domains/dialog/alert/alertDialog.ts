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

export type AlertDialogContentProps<T> = {
    data: T;
};

export type AlertDialogContentType<T> = ComponentType<AlertDialogContentProps<T>>;

export type ConfirmAlertDialogButtonSetProps = {
    type: typeof ALERT_DIALOG_TYPE.CONFIRM;
    useDefaultButtonSet: true;
    cancelFn?: () => (Promise<void> | void);
    confirmFn: () => (Promise<void> | void);
};

export type AlertDialogButtonSetProps = {
    type: Exclude<AlertDialogType, typeof ALERT_DIALOG_TYPE.CONFIRM>;
    useDefaultButtonSet: true;
};

export type AlertDialogProps = (
    {
        type: AlertDialogType;
        useDefaultButtonSet: false;
        Footer?: ComponentType;
    }
) | AlertDialogButtonSetProps | ConfirmAlertDialogButtonSetProps;

export type OpenAlertParams = {
    props: AlertDialogProps;
    overlayOptions?: OpenGlobalOverlayOptions;
};

export type OpenAlertFunction = 
    <T, > (Content: AlertDialogContentType<T>, data: T, params: OpenAlertParams) => void;