import { useCallback, useMemo } from "react";

import ModalDialog from "@/components/dialog/modal/ModalDialog";

import useGlobalOverlay from "../../global/overlay/useGlobalOverlay";

import type { ModalDialogContentType } from "@/domains/dialog/modal/modalDialog";
import type { OpenGlobalOverlayOptions } from "@/domains/global/overlay/globalOverlayType";

const useGlobalModalDialog = () => {
    const { updateGlobalOverlay, closeGlobalOverlay } = useGlobalOverlay();

    const openModal = useCallback(<T, >(Content: ModalDialogContentType<T>, props: T, opts?: { useCloseButton?: boolean; } & OpenGlobalOverlayOptions) => {
        updateGlobalOverlay(
            () => (
                <ModalDialog
                    useCloseButton={ opts && opts.useCloseButton }
                >
                    <Content
                        content={ props }
                    />
                </ModalDialog>
            ),
            {
                isOverlayClickClose: opts && opts.isOverlayClickClose,
                onClick: opts && opts.onClick
            },
        );
    }, [closeGlobalOverlay]);

    const value = useMemo(() => {
        return {
            openModal,
            closeModal: closeGlobalOverlay,
        };
    }, [openModal, closeGlobalOverlay]);
    
    return value;
};

export default useGlobalModalDialog;