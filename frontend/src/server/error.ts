import { LOCALE, } from "@/domains/locale/locale";

import type { LocaleType } from "@/domains/locale/locale";

export const SERVER_ERROR_CODE = {
    DEFAULT: "DEFAULT",
    UNAUTHORIZED: "UNAUTHORIZED",
    LIMIT_EXCEEDED_GROUP_CREATION: "LIMIT_EXCEEDED_GROUP_CREATION",
} as const;

export type ServerErrorCodeType = typeof SERVER_ERROR_CODE[keyof typeof SERVER_ERROR_CODE];

export type ServerErrorContent = {
    errorMessage: string;
    subMessage?: string;
};

export type ServerErrorContentType = Record<ServerErrorCodeType, ServerErrorContent>;

export const SERVER_ERROR_MESSAGE: Record<LocaleType, ServerErrorContentType> = {    
    [LOCALE.KR]: {
        [SERVER_ERROR_CODE.DEFAULT]: {
            errorMessage: "서버 요청에 실패했습니다.",
            subMessage: "문제가 지속되면 관리자에게 문의해 주세요.",
        },
        [SERVER_ERROR_CODE.UNAUTHORIZED]: {
            errorMessage: "로그인이 만료되었습니다.",
            subMessage: "다시 로그인해 주세요.",
        },
        [SERVER_ERROR_CODE.LIMIT_EXCEEDED_GROUP_CREATION]: {
            errorMessage: "그룹 생성 가능 횟수를 초과했습니다.",
            subMessage: "이용 중인 플랜을 확인해 주세요.",
        },
    },
    [LOCALE.EN]: {
        [SERVER_ERROR_CODE.DEFAULT]: {
            errorMessage: "The request failed.",
            subMessage: "If the problem persists, please contact the administrator.",
        },
        [SERVER_ERROR_CODE.UNAUTHORIZED]: {
            errorMessage: "Your session has expired.",
            subMessage: "Please sign in again.",
        },
        [SERVER_ERROR_CODE.LIMIT_EXCEEDED_GROUP_CREATION]: {
            errorMessage: "You've reached the group creation limit.",
            subMessage: "Please check your current plan.",
        },
    },
    [LOCALE.ZH]: {
        [SERVER_ERROR_CODE.DEFAULT]: {
            errorMessage: "服务器请求失败。",
            subMessage: "如果问题仍然存在，请联系管理员。",
        },
        [SERVER_ERROR_CODE.UNAUTHORIZED]: {
            errorMessage: "登录已过期。",
            subMessage: "请重新登录。",
        },
        [SERVER_ERROR_CODE.LIMIT_EXCEEDED_GROUP_CREATION]: {
            errorMessage: "已达到群组创建数量上限。",
            subMessage: "请检查您当前使用的套餐。",
        },
    },
    [LOCALE.JP]: {
        [SERVER_ERROR_CODE.DEFAULT]: {
            errorMessage: "サーバーへのリクエストに失敗しました。",
            subMessage: "問題が解決しない場合は、管理者にお問い合わせください。",
        },
        [SERVER_ERROR_CODE.UNAUTHORIZED]: {
            errorMessage: "ログインの有効期限が切れました。",
            subMessage: "再度ログインしてください。",
        },
        [SERVER_ERROR_CODE.LIMIT_EXCEEDED_GROUP_CREATION]: {
            errorMessage: "作成できるグループ数の上限に達しました。",
            subMessage: "ご利用中のプランをご確認ください。",
        },
    },
};

const isServerErrorCode = (errorCode: string): errorCode is ServerErrorCodeType => {
    return Object.keys(SERVER_ERROR_CODE).includes(errorCode);
};

export const getServerErrorContent = (locale: LocaleType, errorCode: string): ServerErrorContent => {
    const serverErrorMessages = SERVER_ERROR_MESSAGE[locale] 
        ?? SERVER_ERROR_MESSAGE[LOCALE.EN];
    
    if (isServerErrorCode(errorCode)) {
        return serverErrorMessages[errorCode];
    }

    return serverErrorMessages[SERVER_ERROR_CODE.DEFAULT];
};