import useCalendar from "@/hooks/calendar/UseCalendar";
import CalendarViewer from "@/pages/calendar/components/CalendarViewer";

import styles from "./LobbyCalendar.module.css";

const LobbyCalendar = () => {
    const { info, selectedDate, weekdayTexts, handles } = useCalendar();
    return (
        <div
            className={ styles.wrap }
        >
            <article
                className={ styles.calendarBox }
            >
                <CalendarViewer 
                    info={ info }
                    weekdayTexts={ weekdayTexts }
                    isActive={ true }
                    selectedDate={ selectedDate }
                    handles={ handles }
                    eventCounts={ {} }
                />
            </article>
        </div>
    );
};

export default LobbyCalendar;