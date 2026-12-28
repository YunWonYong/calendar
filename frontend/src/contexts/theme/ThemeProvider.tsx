
import type { FC, ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";

import { THEME_TYPES, type ThemeType } from "@/domains/theme/themeTypes";
import { getThemeFromLocalStorage, saveThemeFromLocalStorage } from "@/localStorage/api";

import ThemeContext from "./ThemeContext";

const ThemeProvider: FC<{ children: ReactNode }> = ({ children }) => {
    const [ theme, setTheme ] = useState<ThemeType>(() => {
        const savedTheme = getThemeFromLocalStorage();

        if (savedTheme !== null) {
            return savedTheme;
        }

        let newTheme: ThemeType = THEME_TYPES.LIGHT;

        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
            newTheme = THEME_TYPES.DARK;
        }

        saveThemeFromLocalStorage(newTheme);
        return newTheme;
    });

    useEffect(() => {
        if (document && document.body) {
            document.body.setAttribute("data-theme", theme);
        }
    }, [theme]);

    const onChangeTheme = useCallback((theme: ThemeType) => {
        if (theme !== THEME_TYPES.LIGHT && theme !== THEME_TYPES.DARK) {
            return;
        }

        saveThemeFromLocalStorage(theme);
        setTheme(theme);
    }, []);
    return (
        <ThemeContext.Provider 
            value={{ 
                currentTheme: theme, 
                onChangeTheme, 
                isDarkTheme: theme === THEME_TYPES.DARK,
            }}
        >
            {
                children 
            }
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;