import type { FC } from "react";

import type { AlertDialogContentProps } from "@/domains/dialog/alert/alertDialog";

const GroupCreateConfirmAlertDialogContent: FC<AlertDialogContentProps<undefined>> = () => {
    return (
        <div>
            <h3>
                그룹을 생성하시겠습니까?
            </h3>
        </div>
    );
};

export default GroupCreateConfirmAlertDialogContent;