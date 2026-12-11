import type { FC } from "react";

import Button from "@/components/Button";
import { ModalCloseButton } from "@/components/dialog/modal/ModalDialog";
import ServerErrorMessageBox from "@/components/error/ServerErrorMessageBox";
import { BUTTON_COLOR, BUTTON_SIZE } from "@/domains/button/buttonType";
import { SERVER_ERROR_CODE } from "@/server/error";

import styles from "./GroupCreateErrorModalContent.module.css";

import type { ModalDialogContentPropsType } from "@/domains/dialog/modal/modalDialog";
import type { ErrorCodeData } from "@/domains/fetch/fetchType";


const GroupCreateErrorModalContent: FC<ModalDialogContentPropsType<ErrorCodeData>> = (props) => {
    const { errorCode } = props.content;
    return (
        <div
            className={ styles.wrap }
        >
            <ServerErrorMessageBox 
                errorCode={ errorCode }
            />
            <footer
                className={ styles.footer }
            >
                {
                    errorCode === SERVER_ERROR_CODE.LIMIT_EXCEEDED_GROUP_CREATION
                        &&  <Button 
                                eventName="CREATE_GROUP_SERVER_ERROR_MODAL"
                                onClick={ () => {} }
                                color={ BUTTON_COLOR.BLUE }
                                size={ BUTTON_SIZE.SMALL }
                            />
                }
                <ModalCloseButton 
                    eventName="CREATE_GROUP_ERROR"
                    size={ BUTTON_SIZE.SMALL }
                />
            </footer>
        </div>
    );
};

export default GroupCreateErrorModalContent;