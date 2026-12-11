import { useEffect, useState } from "react";

import { LOCALE } from "@/domains/locale/locale";
import useLocale from "@/hooks/locale/useLocale";

import styles from "./Loading.module.css";

import type { LocaleType } from "@/domains/locale/locale";

const LOADING_TEXT: Record<LocaleType, { text: string; dot: string; }> = {
    [LOCALE.KR]: {
        text: "작업 중입니다",
        dot: ".",
    },
    [LOCALE.EN]: {
        text: "Loading",
        dot: ".",
    },
    [LOCALE.ZH]: {
        text: "正在处理中",
        dot: "。",
    },
    [LOCALE.JP]: {
        text: "処理中",
        dot: "。",
    },
};

const Loading = () => {
    const { locale } = useLocale();
    const dot = LOADING_TEXT[locale].dot;
    const [dots, setDots] = useState("");
    useEffect(() => {
        const tick = setInterval(() => {
            setDots((old) => old.length >= 3 ? "" : old + dot);
        }, 300);

        return () => clearInterval(tick);
    }, [dot]);
    return (
        <div
            className={ styles.wrap }
        >
            <div
                className={ styles.inner }
            >
                <span
                    className={ styles.spinner  }
                ></span>
                <p
                    className={ styles.text }
                >
                    {
                        LOADING_TEXT[locale].text
                    }
                    <span>
                        {
                            dots
                        }
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Loading;