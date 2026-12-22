import type { FC, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { BUTTON_COLOR } from "@/domains/button/buttonType";
import { HEADER_LOGIN_BUTTON_TEXT } from "@/domains/locale/HeaderLocale";
import { LOCALE_DROP_BOX_DISPLAY_MODE } from "@/domains/locale/locale";
import { DisplayMode } from "@/domains/theme/themeButtonType";
import useAuth from "@/hooks/auth/useAuth";
import useLocale from "@/hooks/locale/useLocale";
import { isNullOrUndefined } from "@/lib/validation/validation";

import Button from "../Button";
import { getPageMoveEventName } from "../Link";
import LocaleDropBox from "../locale/LocaleDropBox";
import Logo from "../logo/Logo";
import ThemeToggleButton from "../theme/ThemeToggleButton";

import styles from "./Header.module.css";

type HeaderProps = {
    children: ReactNode;
};

const Header: FC<HeaderProps> = ({ children }) => {
    return (
        <header
            className={ styles.header }
        >
            <div
                className={ styles.left }
            >
                <Logo />
            </div>
            {
                children
            }
            <RightSection />
        </header>
    );
};

const RightSection = () => {
    const { isLogin, userInfo } = useAuth();
    return (
        <div
            className={ styles.right }
        >
            <LocaleDropBox 
                eventSource="MAIN_HEADER_LOCALE_BTN"
                displayMode={ LOCALE_DROP_BOX_DISPLAY_MODE.CYCLE }
            />
            <ThemeToggleButton 
                source="MAIN_HEADER_THEME_BTN"
                displayMode={ DisplayMode.CIRCLE }
            />
            {
                isLogin && !isNullOrUndefined( userInfo )
                    ?   <div></div>
                    :   <LoginButtonBox />
            }
        </div>
    );
};

const LoginButtonBox = () => {
    const nav = useNavigate();
    const { pathname } = useLocation();
    const { locale } = useLocale();
    return (
        <div
            className={ styles.loginButtonBox }
        >
            <Button
                onClick={() => nav("/login")}
                eventName={ getPageMoveEventName(pathname, "/login") }
                color={ BUTTON_COLOR.BLUE }
                className={ styles.loginButton }
            >
                {
                    HEADER_LOGIN_BUTTON_TEXT[locale]
                }
            </Button>
        </div>
    );
};

export default Header;