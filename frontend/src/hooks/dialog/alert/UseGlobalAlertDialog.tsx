
import { useCallback } from "react";

import AlertDialog from "@/components/dialog/alert/AlertDialog";
import useGlobalOverlay from "@/hooks/global/overlay/useGlobalOverlay";

import type { OpenAlertFunction } from "@/domains/dialog/alert/alertDialog";

const useGlobalAlertDialog = () => {
    const { updateGlobalOverlay, closeGlobalOverlay } = useGlobalOverlay();
    const openAlert = useCallback<OpenAlertFunction>((Content, data, params) => {
        updateGlobalOverlay(
            () => (
                <AlertDialog
                    props={ params.props }
                >
                    <Content 
                        data={ data }
                    />
                </AlertDialog>
            ),
            params.overlayOptions,
        );
    }, [updateGlobalOverlay]);
    return {
        openAlert,
        closeAlert: closeGlobalOverlay,
    };
};

export default useGlobalAlertDialog;