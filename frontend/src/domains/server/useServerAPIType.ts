import type { ReactNode } from "react";

import type { AlertDialogContentType, AlertDialogType, OpenAlertFunctionOptions } from "../dialog/alert/alertDialog";
import type { ErrorCodeData } from "../fetch/fetchType";
import type { ModalContentType, ModalOptions } from "../global/modal/globalModalType";

import type { ServerApiClientOptions } from "./serverType";

export const ERROR_MOTION_TYPE = {
    MODAL: "modal",
    CUSTOM: "custom",
    ALERT: "alert",
} as const;

type ErrorMotionData = 
    {
        errorMotionType: typeof ERROR_MOTION_TYPE.MODAL;
        Content: ModalContentType<ErrorCodeData>; 
        options?: ModalOptions;
    } |
    {
        errorMotionType: typeof ERROR_MOTION_TYPE.CUSTOM;
    }|
    {
        errorMotionType: typeof ERROR_MOTION_TYPE.ALERT;
        alertType: AlertDialogType;
        Content: AlertDialogContentType<ErrorCodeData>; 
        options?: OpenAlertFunctionOptions;
    };

type UseServerApiLoadingOption = 
    {
        isLoading: true;
        Content: ReactNode;
    } |
    {
        isLoading: false;
    };

export type UseServerApiParamType<R> = {
    api: (opts: ServerApiClientOptions) => Promise<R | ErrorCodeData>;
    loadingOption?: UseServerApiLoadingOption;
    timeoutMs?: number;
} & ErrorMotionData;

export const isErrorCodeData = (data: unknown): data is ErrorCodeData => {
    return (
        typeof data === "object" &&
        data !== null &&
        "errorCode" in data &&
        typeof data.errorCode === "string"
    );
};

export type ServerApiResult<R> =
    | {
        isSuccess: false;
        isDuplicated: true;
        isError: false;
        isDialogOpen: false;
        data: null;
    }
    | {
        isSuccess: false;
        isDuplicated: false;
        isError: true;
        isDialogOpen: boolean;
        data: ErrorCodeData;
    }
    | {
        isSuccess: true;
        isError: false;
        isDialogOpen: boolean;
        data: R;
    };