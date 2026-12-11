import { type FC, type ReactNode, useMemo } from "react";

import { BUTTON_SIZE } from "@/domains/button/buttonType";
import useGlobalOverlay from "@/hooks/global/overlay/useGlobalOverlay";

import { CloseButton } from "../../Button";
import Container from "../../Container";

import styles from "./ModalDialog.module.css";

import type { ButtonSize } from "@/domains/button/buttonType";

const ModalDialog = ({ children, useCloseButton }: { children: ReactNode; useCloseButton?: boolean; }) => {
    return (
        <div
            className={ styles.modalWrap }
        >
            <Container>
                {
                    children
                }
            </Container>
            {
                useCloseButton &&
                    <footer
                        className={ styles.footer }
                    >
                        <ModalCloseButton 
                            size={ BUTTON_SIZE.SMALL }
                        />
                    </footer>
            }
        </div>
    );
};


export const ModalCloseButton: FC<{ eventName?: string; size?: ButtonSize; isBarButtonType?: boolean; }> = ({ eventName, size, isBarButtonType }) => {
    const { closeGlobalOverlay } = useGlobalOverlay();
    const closeButtonEventName = useMemo(() => {
        const en = "MODAL_CLOSE";

        if (eventName) {
            return `${eventName}_${en}`;
        }

        return en;
    }, [eventName]);
    return (
        <CloseButton 
            eventName={ closeButtonEventName }
            onClick={ closeGlobalOverlay }
            size={ size }
            isBarButtonType={ isBarButtonType }
        />
    );
};

export default ModalDialog;