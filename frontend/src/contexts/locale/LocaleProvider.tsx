import type { FC, ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

import { consoleLogger } from "@/analytics/logger/console";
import { LOCALE } from "@/domains/locale/locale";
import { isEmpty, isNullOrUndefined } from "@/lib/validation/validation";
import { getLocaleFromLocalStorage, saveLocaleFromLocalStorage } from "@/localStorage/api";

import LocaleContext from "./LocaleContext";

import type { LocaleType } from "@/domains/locale/locale";


const LOCALE_HTML_LANG: Record<LocaleType, string> = {
    [LOCALE.KR]: "ko",
    [LOCALE.EN]: "en",
    [LOCALE.JP]: "ja",
    [LOCALE.ZH]: "zh-CN"
};

const LOCALE_FONT_LINK_TAG_ID = "dynamic-download-font-link";

const LOCALE_FONT_URLS = {
    [LOCALE.JP]: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@100..900&display=swap",
    [LOCALE.ZH]: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@100..900&display=swap",
};

const getDefaultLocale = (): LocaleType => {
    if (typeof navigator === "undefined" || isEmpty(navigator.languages)) {
        return LOCALE.KR;
    }

    const languages = navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];

    for (const language of languages) {
        const normalizedLanguage = language.toLowerCase();

        if (normalizedLanguage.startsWith("ko")) {
            return LOCALE.KR;
        }

        if (normalizedLanguage.startsWith("ja")) {
            return LOCALE.JP;
        }

        if (normalizedLanguage.startsWith("zh")) {
            return LOCALE.ZH;
        }

        if (normalizedLanguage.startsWith("en")) {
            return LOCALE.EN;
        }
    }

    return LOCALE.KR;
};

const getLinkTagId = (locale: LocaleType): string => {
    return `${LOCALE_FONT_LINK_TAG_ID}_${locale}`;
}

const checkAlreadLinkTag = (locale: LocaleType): boolean => {
    const linkTag = document.getElementById(getLinkTagId(locale));
    return !isNullOrUndefined(linkTag);
};

const makeLinkTag = (locale: LocaleType, url: string): HTMLLinkElement => {
    const linkTag = document.createElement("LINK") as HTMLLinkElement ;
    linkTag.id = getLinkTagId(locale);
    linkTag.rel = "stylesheet";
    linkTag.href = url;
    return linkTag;
};

const makeDownloadFontLinkTag = (locale: LocaleType, url: string): HTMLLinkElement => {
    const linkTag = makeLinkTag(locale, url);

    linkTag.onload = async () => {
        try {
            const fontFamily = locale === LOCALE.JP
                ? "Noto Sans JP"
                : "Noto Sans SC";

            const sampleText = locale === LOCALE.JP ? "あ" : "汉";
            
            const loadedFonts = await document.fonts.load(
                `16px "${fontFamily}"`,
                sampleText,
            );

            consoleLogger.log(
                `${locale} locale font load result: `,
                loadedFonts.length > 0
            );
        } catch (e) {
            consoleLogger.warn(
                `${locale} locale font load failed: `,
                e
            );
            linkTag.remove();
        }
    };

    linkTag.onerror = () => {
        consoleLogger.error(`${locale} locale font stylesheet load failed.`);
        linkTag.remove();
    };

    return linkTag;
};

const LocaleProvider: FC<{ children: ReactNode; }> = ({ children }) => {
    const [locale, setLocale] = useState<LocaleType>(() => {
        const savedLocale = getLocaleFromLocalStorage();

        if (savedLocale) {
            return savedLocale;
        }

        const defaultLocale = getDefaultLocale();
        saveLocaleFromLocalStorage(defaultLocale);
        return defaultLocale;
    });

    useEffect(() => {
        if (!document || !document.documentElement) {
            return;
        }

        const html = document.documentElement;
        html.lang = LOCALE_HTML_LANG[locale];
        html.dataset.locale = locale;

        if (locale === LOCALE.JP || locale === LOCALE.ZH) {
            if (checkAlreadLinkTag(locale)) {
                return;
            }

            // 일본어나 중국어 폰트는 동적으로 로딩 처리.
            const url = LOCALE_FONT_URLS[locale];
            const linkTag = makeDownloadFontLinkTag(locale, url);
            document.head.appendChild(linkTag);
        }
    }, [locale]);

    const orderedLocaleList = useMemo(() => {
        return [
            LOCALE.KR,
            LOCALE.EN,
            LOCALE.ZH,
            LOCALE.JP
        ];
    }, []);

    const otherLocaleList = useMemo(() => {
        return orderedLocaleList.filter(
            (localeType) => localeType !== locale,
        );
    }, [orderedLocaleList, locale]);

    const changeLocale = (changeLocale: LocaleType) => {
        if (locale === changeLocale) {
            return;
        }

        saveLocaleFromLocalStorage(changeLocale);
        setLocale(changeLocale);
    };

    return (
        <LocaleContext.Provider
            value={{
                locale,
                orderedLocaleList,
                otherLocaleList,
                changeLocale
            }}
        >
            {
                children
            }
        </LocaleContext.Provider>
    );
};

export default LocaleProvider;