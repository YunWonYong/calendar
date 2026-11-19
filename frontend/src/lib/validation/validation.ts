import { DIGIT_FORMAT_TEXT, getInvalidErrorMessageByLocale, INVALID_ERROR_MESSAGE_TYPES } from "./errorMessage";

import type { LocaleType } from "@/domains/locale/locale";

/**
 * 문자열에 Emoji Presentation 문자가 포함되어 있는지 확인합니다.
 *
 * @param value 검사할 문자열
 * @returns Emoji Presentation 문자가 하나라도 포함되어 있으면 true
 */
const EMOJI_REGEX = /\p{Emoji_Presentation}/u;
export const hasEmoji = (value: string) => EMOJI_REGEX.test(value);

export const getEmojiErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.EMOJI, locale);

/**
 * Unicode 구두점 및 기호가 포함되어 있는지 확인합니다.
 *
 * 검사 대상:
 * - Unicode 구두점 (Punctuation)
 * - Unicode 기호 (Symbol)
 * - 일반적인 이모지 기호
 *
 * 한글, 영문, 숫자, 한자, 히라가나, 가타카나 등 문자는 허용합니다.
 *
 * @param value 검사할 문자열
 * @returns 구두점 또는 기호가 포함되어 있으면 true
 */
const SPECIAL_CHARACTER_REGEX = /[\p{P}\p{S}]/u;

export const hasSpecialCharacter = (value: string): boolean => {
    return SPECIAL_CHARACTER_REGEX.test(value);
};

const INVALID_SPECIAL_CHARACTER_REGEX = /[\[\]{}\\|`";:=^*<>,]/;
/**
 * 일반적으로 허용하지 않는 특수문자가 포함되어 있는지 확인합니다.
 *
 * 허용하지 않는 특수문자:    
 * [ ] { } \ | ' " ; : = ^ * < > ,
 * 
 * @param value 검사할 문자열
 * @returns 허용하지 않는 특수문자가 포함되어 있으면 true
 */
export const hasInvalidSpecialCharacter = (value: string) =>
    INVALID_SPECIAL_CHARACTER_REGEX.test(value);

export const getSpecialCharacterErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.INVALID_SPECIAL_CHARACTER, locale);

const ALLOWED_SPECIAL_CHARACTERS = new Set([
    "@",
    "#",
    // "$",
    // "%",
    "~",
    "_",
    "-",
    // ".",
    "+",
    "&",
    // "'",
]);

/**
 * 허용하지 않는 특수문자가 포함되어 있는지 확인합니다.
 *
 * 허용하는 특수문자:
 * @ # ~ _ -  + &  
 *
 * 금지로 변경된 특수문자:
 * $ % . '
 * @param value 검사할 문자열
 * @returns 허용되지 않은 Unicode 특수문자가 포함되어 있으면 true
 */
export const hasInvalidSpecialCharacterStrict = (value: string) => {
    for (const char of value) {
        if (
            hasSpecialCharacter(char) &&
            !ALLOWED_SPECIAL_CHARACTERS.has(char)
        ) {
            return true;
        }
    }

    return false;
};

export const getSpecialCharacterStrictErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.INVALID_SPECIAL_CHARACTER_STRICT, locale);

/**
 * 일반 공백(" ")을 제외한 금지된 whitespace가 포함되어 있는지 확인합니다.
 *
 * 금지되는 whitespace:
 * - \t Tab
 * - \n Line Feed
 * - \r Carriage Return
 * - \f Form Feed
 * - \v Vertical Tab
 * - \u00A0 Non-breaking Space
 *
 * @param value 검사할 문자열
 * @returns 금지된 whitespace가 포함되어 있으면 true
 */
const INVALID_WHITESPACE_REGEX = /[\t\n\r\f\v\u00A0]/;
export const hasInvalidWhitespace = (value: string) =>
    INVALID_WHITESPACE_REGEX.test(value);

export const getWhitespaceErrorMessage = (locale: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.INVALID_WHITESPACE, locale);

const WHITESPACE_REGEX = /\s/;

export const hasWhitespace = (value: string): boolean => {
    return WHITESPACE_REGEX.test(value);
};

/**
 * 모든 whitespace가 연속으로 2개 이상 포함되어 있는지 확인합니다.
 *
 * 일반 공백(" ")뿐만 아니라 \t, \n 등의 whitespace도 검사합니다.
 *
 * @param value 검사할 문자열
 * @returns whitespace가 2개 이상 연속으로 포함되어 있으면 true
 */
const CONSECUTIVE_SPACE_REGEX = /\s{2,}/;
export const hasConsecutiveWhitespace = (value: string) =>
    CONSECUTIVE_SPACE_REGEX.test(value);

export const getConsecutiveWhitespaceErrorMessage = (locale: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.CONSECUTIVE_SPACE, locale);

/**
 * 문자열의 첫 번째 문자가 whitespace인지 확인합니다.
 *
 * @param value 검사할 문자열
 * @returns 첫 문자가 whitespace이면 true
 */
export const startsWithWhitespace = (value: string) =>
    /\s/.test(value.charAt(0));

export const getStartsWithWhitespaceErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.START_WHITESPACE, locale);

/**
 * 문자열의 첫 번째 문자가 숫자, whitespace, 특수문자 또는 이모지인지 확인합니다.
 *
 * 검사 대상:
 * - 숫자
 * - whitespace
 * - Unicode 구두점 및 기호
 * - Emoji Presentation 문자
 *
 * @param value 검사할 문자열
 * @returns 첫 번째 문자가 허용되지 않는 문자이면 true
 */
const INVALID_START_CHARACTER_REGEX =
    /^(?:\d|\s|[\p{P}\p{S}])/u;

export const hasInvalidStartCharacter = (value: string) => INVALID_START_CHARACTER_REGEX.test(value);

export const getStartCharacterErrorMessage = (locale?: LocaleType) =>
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.START_CHARACTER, locale);

/**
 * 주어진 값이 null인지 확인합니다.
 *
 * @param value 검사할 값
 * @returns 값이 null이면 true
*/
export const isNull = (value: unknown): value is null => value === null;
export const isNullOrUndefined = (value: unknown): value is null | undefined => value === null || value === undefined;
export const getNullErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.NULL, locale);

/**
 * 값이 비어 있는지 확인합니다.
 *
 * 다음 값을 비어 있는 것으로 판단합니다.
 * - null
 * - undefined
 * - 빈 문자열
 * - 빈 배열
 * - 프로퍼티가 없는 객체
 *
 * @param value 검사할 값
 * @returns 값이 비어 있으면 true
 */
export const isEmpty = (value: unknown): boolean => {
    if (value === null || value === undefined) {
        return true;
    }

    if (typeof value === "string") {
        return value.length === 0;
    }

    if (Array.isArray(value)) {
        return value.length === 0;
    }

    if (typeof value === "object") {
        return Object.keys(value).length === 0;
    }

    return false;
};

export const getEmptyErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.EMPTY, locale);

export const isBlank = (value: string) => value.trim().length === 0;

export const getBlankErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.BLANK, locale);

const NUMBER_TEXT_REGEX = /^-?\d+(?:\.\d+)?$/;
/**
 * 문자열이 십진수 형태의 숫자로 구성되어 있는지 확인합니다.
 *
 * 정수, 음수, 소수를 허용하며 정수 부분의 선행 0도 허용합니다.
 *
 * 허용 예시:
 * - 0
 * - 123
 * - 00123
 * - -123
 * - 0.5
 * - -0.5
 * - 001.23
 *
 * 허용하지 않는 예시:
 * - +123
 * - .5
 * - 1.
 * - 1e10
 *
 * @param value 검사할 문자열
 * @returns 십진수 형태의 숫자이면 true
 */
export const isNumberText = (value: string) => NUMBER_TEXT_REGEX.test(value);

export const getNumberTextErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.NUMBER_TEXT, locale);

const STRICT_NUMBER_TEXT_REGEX = /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/;
/**
 * 문자열이 정규화되지 않는 십진수 형태의 숫자로 구성되어 있는지 확인합니다.
 *
 * 정수, 음수, 소수를 허용하며 정수 부분의 선행 0은 허용하지 않습니다.
 *
 * 허용 예시:
 * - 0
 * - 123
 * - -123
 * - 0.5
 * - -0.5
 * - 123.45
 *
 * 허용하지 않는 예시:
 * - 00123
 * - 01.23
 * - -00123
 * - +123
 * - .5
 * - 1.
 * - 1e10
 *
 * @param value 검사할 문자열
 * @returns 정규화 가능한 십진수 형태의 숫자이면 true
 */
export const isNumberTextStrict = (value: string) => STRICT_NUMBER_TEXT_REGEX.test(value);

export const getNumberTextStrictErrorMessage = (locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.NUMBER_TEXT_STRICT, locale);

/**
 * 문자열의 길이가 지정한 최소 길이보다 짧은지 확인합니다.
 *
 * @param value 검사할 문자열
 * @param minLength 허용할 최소 길이
 * @returns 문자열의 길이가 최소 길이보다 짧으면 true
*/
export const isShorterThan = (value: string, minLength: number) => value.length < minLength;

export const getShorterThanErrorMessage = (minLength: number, locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.SHORTER_THAN, locale).replace(DIGIT_FORMAT_TEXT, minLength.toString());

/**
 * 문자열의 길이가 지정한 최대 길이보다 긴지 확인합니다.
 *
 * @param value 검사할 문자열
 * @param maxLength 허용할 최대 길이
 * @returns 문자열의 길이가 최대 길이보다 길면 true
*/
export const isLongerThan = (value: string, maxLength: number) => value.length > maxLength;

export const getLongerThanErrorMessage = (maxLength: number, locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.LONGER_THAN, locale).replace(DIGIT_FORMAT_TEXT, maxLength.toString());

/**
 * 문자열의 길이가 지정한 최소 길이보다 짧거나 최대 길이보다 긴지 확인합니다.
 *
 * @param value 검사할 문자열
 * @param minLength 허용할 최소 길이
 * @param maxLength 허용할 최대 길이
 * @returns 문자열의 길이가 허용 범위를 벗어나면 true
*/
export const isOutsideLength = (value: string, minLength: number, maxLength: number) => 
    isShorterThan(value, minLength) ||
    isLongerThan(value, maxLength);

export const getOutsideLengthErrorMessage = (minLength: number, maxLength: number, locale?: LocaleType) => 
    getInvalidErrorMessageByLocale(INVALID_ERROR_MESSAGE_TYPES.OUTSIDE_LENGTH, locale)
        .replace(DIGIT_FORMAT_TEXT, minLength.toString())
        .replace(DIGIT_FORMAT_TEXT, maxLength.toString());

const KOREAN_REGEX = /[ㄱ-힣]/;

export const hasKorean = (value: string): boolean => {
    return KOREAN_REGEX.test(value);
};

// 자음과 모음 검증 패턴 (Consonant & Vowel Pattern)
const INCOMPLETE_KOREAN_REGEX  = /[ㄱ-ㅎㅏ-ㅣ]/;

export const hasIncompleteKorean = (value: string): boolean => {
    if (!hasKorean(value)) {
        return false;
    }

    return INCOMPLETE_KOREAN_REGEX.test(value);
}

const FIRST_CHAR_NUMBER_TEXT_REGEX = /^[0-9]$/;

export const startsWithNumberText = (value: string): boolean => {
    const firstChar = value.charAt(0);
    return FIRST_CHAR_NUMBER_TEXT_REGEX.test(firstChar);
};

const INVALID_ALPHANUMERIC_TEXT_REGEX = /[^A-Za-z0-9]/;

export const hasInvalidAlphaNumericText = (value: string): boolean => {
    return INVALID_ALPHANUMERIC_TEXT_REGEX.test(value);
};