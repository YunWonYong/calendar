import type { FC, ReactNode } from "react";

import { CancelButton, CloseButton, ConfirmButton } from "@/components/Button";
import Image from "@/components/Image";
import { ALERT_DIALOG_TYPE, type AlertDialogType } from "@/domains/dialog/alert/alertDialog";
import useGlobalOverlay from "@/hooks/global/overlay/useGlobalOverlay";

import styles from "./AlertDialog.module.css";

import ConfirmIcon from "@/assets/dialog/alert/confirm.webp";
import NormalIcon from "@/assets/dialog/alert/normal.webp";
import NotiIcon from "@/assets/dialog/alert/noti.webp";
import WarningIcon from "@/assets/dialog/alert/warning.webp";

import type { AlertDialogButtonSetProps, AlertDialogProps, ConfirmAlertDialogButtonSetProps} from "@/domains/dialog/alert/alertDialog";

const AlertDialog: FC<{ children: ReactNode; props: AlertDialogProps; }> = ({ children, props }) => {
    const { type } = props;
    return (
        <div
            className={ styles.wrap }
        >
            <AlertIcon 
                type={ type }
            />
            <article
                className={ styles.article }
            >
                {
                    children
                }
            </article>
            {
                props.useDefaultButtonSet
                    ?   <footer
                            className={ styles.footer }
                        >
                            <AlertButtonSet 
                                { ...props }
                            />
                        </footer>
                    :   props.Footer
                        ?   <props.Footer />
                        :   undefined
            }
        </div>
    );
};

const iconByType: Record<AlertDialogType, string> = {
    [ALERT_DIALOG_TYPE.CONFIRM]: ConfirmIcon,
    [ALERT_DIALOG_TYPE.NORMAL]: NormalIcon,
    [ALERT_DIALOG_TYPE.NOTI]: NotiIcon,
    [ALERT_DIALOG_TYPE.WARNING]: WarningIcon,
};

const AlertIcon: FC<{ type: AlertDialogType; }> = ({ type }) => {

    return (
        <div
            className={ styles.iconBox }
        >
            <Image 
                alt={ `${type} alert dialog icon` }
                src={ iconByType[type] }
                className={ styles.icon }
            />
        </div>
    );
};

const AlertButtonSet: FC<AlertDialogButtonSetProps | ConfirmAlertDialogButtonSetProps> = (props) => {
    const { closeGlobalOverlay } = useGlobalOverlay();
    const { type } = props;

    if (type === ALERT_DIALOG_TYPE.CONFIRM) {
        return (
            <ConfirmAlertButtonSet 
                { ...props }
                cancelFn={() => {
                    if (props.cancelFn) {
                        props.cancelFn();
                    }

                    closeGlobalOverlay();
                }}
            />
        );
    }

    
    return (
        <CloseButton 
            eventName="ALERT_DIALOG_CLOSE_BTN"
            onClick={ closeGlobalOverlay }
        />
    );
};

const ConfirmAlertButtonSet: FC<ConfirmAlertDialogButtonSetProps & { cancelFn: () => void; }> = ({ confirmFn, cancelFn }) => {
    return (
        <>
            <CancelButton 
                eventName="ALERT_DIALOG_CANCEL_BTN"
                onClick={ cancelFn }
            />
            <ConfirmButton 
                eventName="ALERT_DIALOG_CONFIRM_BTN"
                onClick={ confirmFn }
            />
        </>
    );
};

export default AlertDialog;