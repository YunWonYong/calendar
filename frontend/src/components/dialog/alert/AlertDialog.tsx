import type { FC, ReactNode } from "react";

import { CloseButton } from "@/components/Button";
import Image from "@/components/Image";
import { ALERT_DIALOG_TYPE, type AlertDialogType } from "@/domains/dialog/alert/alertDialog";
import useGlobalOverlay from "@/hooks/global/overlay/useGlobalOverlay";

import styles from "./AlertDialog.module.css";

import ConfirmIcon from "@/assets/dialog/alert/confirm.webp";
import NormalIcon from "@/assets/dialog/alert/normal.webp";
import NotiIcon from "@/assets/dialog/alert/noti.webp";
import WarningIcon from "@/assets/dialog/alert/warning.webp";

const AlertDialog: FC<{ children: ReactNode; type: AlertDialogType; useCloseButton?: boolean; }> = ({ children, type, useCloseButton }) => {
    const { closeGlobalOverlay } = useGlobalOverlay();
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
                useCloseButton &&
                    <footer
                        className={ styles.footer }
                    >
                        <CloseButton 
                            eventName="ALERT_DIALOG_CLOSE"
                            onClick={ closeGlobalOverlay }
                        />
                    </footer>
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

export default AlertDialog;