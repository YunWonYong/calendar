import type { FC } from "react";

import { GROUP_CREATE_CONFIRM_TEXT } from "@/domains/group/create";
import useLocale from "@/hooks/locale/useLocale";

import type { AlertDialogContentProps } from "@/domains/dialog/alert/alertDialog";

const GroupCreateConfirmAlertDialogContent: FC<AlertDialogContentProps<undefined>> = () => {
    const { locale } = useLocale();

    return (
        <div>
            <h3>
                {
                    GROUP_CREATE_CONFIRM_TEXT[locale]
                }
            </h3>
        </div>
    );
};

export default GroupCreateConfirmAlertDialogContent;