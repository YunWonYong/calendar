import { useCallback, useState } from "react";

import { trackClickAndPreventDefault } from "@/analytics/button";
import Container from "@/components/Container";
import CalendarProvider from "@/contexts/calendar/CalendarProvider";
import useLocale from "@/hooks/locale/useLocale";

import LobbyAside from "./aside/LobbyAside";
import LobbyCalendar from "./components/LobbyCalendar";

import styles from "./LobbyPage.module.css";

import type { LobbyAsideState } from "./LobbyTypes";

const LobbyPage = () => {
    const { locale } = useLocale();
    const [ asideState, setAsideState ] = useState<LobbyAsideState>("collapsed");
    const toggleAsideState = useCallback((event: React.MouseEvent<HTMLElement, MouseEvent>) => {
        trackClickAndPreventDefault(
            event,
            `LOBBY-ASIDE-${asideState.toUpperCase()}`,
            () => {
                setAsideState((prev: LobbyAsideState) => {
                    return prev === "collapsed"? "expanded": "collapsed";
                });
            },
        );
    }, [asideState]);
    
    return (
        <div
            className={ styles.lobbyWrap }
            data-display-type={ asideState }
        >
            <div
                className={ styles.lobbyAsideLayout }
            >
                <LobbyAside 
                    asideState={ asideState }
                    toggleAsideState={ toggleAsideState }
                />
            </div>

            <section
                className={ styles.lobbySection }
            >
                <Container
                    className={ styles.lobbySectionContainer }
                >
                    <CalendarProvider
                        locale={ locale }
                    >
                        <LobbyCalendar />
                    </CalendarProvider>
                </Container>
            </section>
        </div>
    );
};

export default LobbyPage;