import { type FC, memo, type ReactNode, useMemo } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import { BUTTON_SIZE } from "@/domains/button/buttonType";
import { MODAL_DIALOG_PRESENTATION_TYPE } from "@/domains/dialog/modal/modalDialog";
import useGlobalOverlay from "@/hooks/global/overlay/useGlobalOverlay";
import { isNullOrUndefined } from "@/lib/validation/validation";

import { CloseButton } from "../../Button";

import styles from "./ModalDialog.module.css";

import type { ButtonSize } from "@/domains/button/buttonType";
import type { DesktopModalDialogPresentationType, MobileModalDialogPresentationType, ModalDialogPresentationType } from "@/domains/dialog/modal/modalDialog";

type ResolvedModalDialogPresentationType = {
    desktop: DesktopModalDialogPresentationType;
    // isDesktopFullPresentationType: boolean;
    mobile: MobileModalDialogPresentationType;
    // isMobileFullPresentationType: boolean;
    // isFullType: boolean;
};

const resolveModalDialogPresentationType = (presentationType?: ModalDialogPresentationType): ResolvedModalDialogPresentationType => {
    const result: ResolvedModalDialogPresentationType = {
        desktop: MODAL_DIALOG_PRESENTATION_TYPE.DESKTOP.BASIC,
        // isDesktopFullPresentationType: false,
        mobile: MODAL_DIALOG_PRESENTATION_TYPE.MOBILE.BOTTOM_SHEET,
        // isMobileFullPresentationType: false,
        // isFullType: false,
    };

    if (isNullOrUndefined(presentationType)) {
        return result;
    } 
    
    if (!isNullOrUndefined(presentationType.desktop)) {
        result.desktop = presentationType.desktop;
    }
    
    if (!isNullOrUndefined(presentationType.mobile)) {
        result.mobile = presentationType.mobile;
    }
    
    // if (result.desktop.indexOf("full") > -1) {
    //     result.isDesktopFullPresentationType = true;
    // }

    // result.isDesktopFullPresentationType =
    //     result.desktop === MODAL_DIALOG_PRESENTATION_TYPE.DESKTOP.FULL;

    // result.isMobileFullPresentationType =
    //     result.mobile === MODAL_DIALOG_PRESENTATION_TYPE.MOBILE.FULL ||
    //     result.mobile === MODAL_DIALOG_PRESENTATION_TYPE.MOBILE.FULL_BOTTOM_SHEET;

    // result.isFullType =
    //     result.isDesktopFullPresentationType ||
    //     result.isMobileFullPresentationType;
    return result;
};

// let rendaringCount = 0;
const ModalDialog = memo(({ children, useCloseButton = false, presentationType, positionCenter, defaultPadding = true, }: { children: ReactNode; useCloseButton?: boolean; presentationType?: ModalDialogPresentationType; positionCenter?: boolean;  defaultPadding?: boolean; }) => {
    const resolvedPresentationType = resolveModalDialogPresentationType(presentationType);
    // consoleLogger.debug("ModalDialog rendaringCount: ", ++rendaringCount);
    consoleLogger.debug("ModalDialog: ", resolvedPresentationType);
    // if (resolvedPresentationType.isFullType) {
    //     return (
    //         <FullMotalDialog 
    //             desktop={ resolvedPresentationType.desktop }
    //             mobile={ resolvedPresentationType.mobile }
    //             content={ children }
    //         />
    //     );
    // }
    return (
        <Modal
            desktop={ resolvedPresentationType.desktop }
            mobile={ resolvedPresentationType.mobile }
            useCloseButton={ useCloseButton }
            content={ children }
            center={ positionCenter }
            defaultPadding={ defaultPadding }
        />
    );
});


// const FullMotalDialog: FC<{ content: ReactNode; desktop: DesktopModalDialogPresentationType; mobile: MobileModalDialogPresentationType; }> = ({ content, desktop, mobile }) => {
//     const fullModalRoot = document.getElementById("fullModalRoot");
//     if (fullModalRoot === null) {
//         throw new Error("fullModalRoot element not found.");
//     }

//     return createPortal(
//         <Overlay>
//             <Modal 
//                 content={ content }
//                 desktop={ desktop }
//                 mobile={ mobile }
//                 useCloseButton={ false }
//             />
//         </Overlay>
//         ,
//         fullModalRoot,
//     );
// };

const Modal: FC<{ content: ReactNode; useCloseButton: boolean; desktop: DesktopModalDialogPresentationType; mobile: MobileModalDialogPresentationType; center?: boolean; defaultPadding?: boolean; }> = ({ content, useCloseButton, desktop, mobile, center = false, defaultPadding = true, }) => {
    return (
        <div
            className={ styles.modalWrap }
            data-desktop-presentation-type={ desktop }
            data-mobile-presentation-type={ mobile }
            data-position-center={ center }
            data-default-padding={ defaultPadding }
        >
            {
                content
            }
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