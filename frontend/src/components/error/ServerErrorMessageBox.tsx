import type { FC } from "react";

import useLocale from "@/hooks/locale/useLocale";
import { getServerErrorContent } from "@/server/error";

import styles from "./ServerErrorMessageBox.module.css";

import type { ErrorCodeData } from "@/domains/fetch/fetchType";

const ServerErrorMessageBox: FC<ErrorCodeData> = ({ errorCode }) => {
    const { locale } = useLocale();
    const { errorMessage, subMessage } = getServerErrorContent(locale, errorCode);
    return (
        <div
            className={ styles.wrap }
        >
            <h3
                className={ styles.mainText }
            >
                {
                    errorMessage
                }
            </h3>
            {
                subMessage &&
                    <p
                        className={ styles.subText }
                    >
                        {
                            subMessage
                        }
                    </p>
            }
        </div>
    );
};

export default ServerErrorMessageBox;