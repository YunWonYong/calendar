import { useCallback } from "react";

import AlertDialog from "@/components/dialog/alert/AlertDialog";
import { ALERT_DIALOG_TYPE } from "@/domains/dialog/alert/alertDialog";
import useGlobalOverlay from "@/hooks/global/overlay/useGlobalOverlay";
import { isNullOrUndefined } from "@/lib/validation/validation";

import type { OpenAlertFunction } from "@/domains/dialog/alert/alertDialog";

const useGlobalAlertDialog = () => {
    const { openGlobalOverlay, updateGlobalOverlay, closeGlobalOverlay, isOpenGlobalOverlay } = useGlobalOverlay();

    const openAlert = useCallback<OpenAlertFunction>((Content, data, type, options) => {
        if (isNullOrUndefined(options)) {
            options = {
                useCloseButton: false,
                isOverlayClickClose: type === ALERT_DIALOG_TYPE.NOTI,
            };
        }

        let fn = openGlobalOverlay;

        if (isOpenGlobalOverlay) {
            fn = updateGlobalOverlay;
        }

        fn(
            () => (
                <AlertDialog
                    type={ type }
                    useCloseButton={ options.useCloseButton }
                >
                    <Content 
                        data={ data }
                    />
                </AlertDialog>
            ),
            options,
        );
    }, [openGlobalOverlay, updateGlobalOverlay, isOpenGlobalOverlay]);

    return {
        openAlert,
        closeAlert: closeGlobalOverlay,
    };
};

export default useGlobalAlertDialog;