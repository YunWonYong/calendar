import type { FC } from "react";

import useLocale from "@/hooks/locale/useLocale";
import { getServerErrorContent } from "@/server/error";

import type { ErrorCodeData } from "@/domains/fetch/fetchType";

const ServerErrorMessageBox: FC<ErrorCodeData> = ({ errorCode }) => {
    const { locale } = useLocale();
    const { errorMessage, subMessage } = getServerErrorContent(locale, errorCode);
    return (
        <div>
            <h3>
                {
                    errorMessage
                }
            </h3>
            {
                subMessage &&
                    <p>
                        {
                            subMessage
                        }
                    </p>
            }
        </div>
    );
};

export default ServerErrorMessageBox;