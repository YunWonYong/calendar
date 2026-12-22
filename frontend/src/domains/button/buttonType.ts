import type { ButtonHTMLAttributes, ReactNode } from "react";

import { LOCALE } from "../locale/locale";

import type { LocaleType } from "../locale/locale";

export type ButtonProps = {
    eventName: string;
    title?: string;
    onClick: () => void | Promise<void>;
    size?: ButtonSize;
    color?: ButtonColor;
    children?: ReactNode;
    isBarButtonType?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const BUTTON_SIZE = {
    SMALL: "small",
    MEDIUM: "medium",
    LARGE: "large"
} as const;
export type ButtonSize = typeof BUTTON_SIZE[keyof typeof BUTTON_SIZE];

export const BUTTON_COLOR = {
    RED: "red",
    BLUE: "blue",
    GREEN: "green",
    DEFAULT: "default",
    PURPLE: "purple",
    AMBER: "amber",
    SLATE: "slate",
    TEAL: "teal",
    PINK: "pink"
} as const;
export type ButtonColor = typeof BUTTON_COLOR[keyof typeof BUTTON_COLOR];

export const BUTTON_TEXT_TYPE = {
    CLOSE: "CLOSE",
    OPEN: "OPEN",
    MODIFY: "MODIFY",
    SUBMIT: "SUBMIT",
    CANCEL: "CANCEL",
    CONFIRM: "CONFIRM",
} as const;

export type ButtonTextType = typeof BUTTON_TEXT_TYPE[keyof typeof BUTTON_TEXT_TYPE];

export const BUTTON_TEXT: Record<LocaleType, Record<ButtonTextType, string>> = {
    [LOCALE.KR]: {
        [BUTTON_TEXT_TYPE.CLOSE]: "닫기",
        [BUTTON_TEXT_TYPE.OPEN]: "열기",
        [BUTTON_TEXT_TYPE.MODIFY]: "수정",
        [BUTTON_TEXT_TYPE.SUBMIT]: "생성",
        [BUTTON_TEXT_TYPE.CANCEL]: "취소",
        [BUTTON_TEXT_TYPE.CONFIRM]: "확인",
    },
    [LOCALE.EN]: {
        [BUTTON_TEXT_TYPE.CLOSE]: "Close",
        [BUTTON_TEXT_TYPE.OPEN]: "Open",
        [BUTTON_TEXT_TYPE.MODIFY]: "Edit",
        [BUTTON_TEXT_TYPE.SUBMIT]: "Create",
        [BUTTON_TEXT_TYPE.CANCEL]: "Cancel",
        [BUTTON_TEXT_TYPE.CONFIRM]: "Confirm",
    },
    [LOCALE.ZH]: {
        [BUTTON_TEXT_TYPE.CLOSE]: "关闭",
        [BUTTON_TEXT_TYPE.OPEN]: "打开",
        [BUTTON_TEXT_TYPE.MODIFY]: "编辑",
        [BUTTON_TEXT_TYPE.SUBMIT]: "创建",
        [BUTTON_TEXT_TYPE.CANCEL]: "取消",
        [BUTTON_TEXT_TYPE.CONFIRM]: "确认",
    },
    [LOCALE.JP]: {
        [BUTTON_TEXT_TYPE.CLOSE]: "閉じる",
        [BUTTON_TEXT_TYPE.OPEN]: "開く",
        [BUTTON_TEXT_TYPE.MODIFY]: "編集",
        [BUTTON_TEXT_TYPE.SUBMIT]: "作成",
        [BUTTON_TEXT_TYPE.CANCEL]: "キャンセル",
        [BUTTON_TEXT_TYPE.CONFIRM]: "確認",
    },
};