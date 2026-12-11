import type { FC } from "react";

import ServerErrorMessageBox from "@/components/error/ServerErrorMessageBox";

import type { AlertDialogProps } from "@/domains/dialog/alert/alertDialog";
import type { ErrorCodeData } from "@/domains/fetch/fetchType";

const GroupCreateErrorAlertDialogContent: FC<AlertDialogProps<ErrorCodeData>> = ({ data }) => {
    return (
        <ServerErrorMessageBox 
            errorCode={ data.errorCode }
        />
    );
};

export default GroupCreateErrorAlertDialogContent;