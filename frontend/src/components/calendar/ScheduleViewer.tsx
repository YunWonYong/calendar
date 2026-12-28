import useLocale from "@/hooks/locale/useLocale";
import { toDateString } from "@/lib/calendar/calendar";

import Container from "../Container";

import styles from "./ScheduleViewer.module.css";

import type { CalendarDate, CalendarMonth } from "@/domains/calendar/calendarType";
import type { ModalDialogContentType } from "@/domains/dialog/modal/modalDialog";

const ScheduleViewer: ModalDialogContentType<{ jumpMonth: (date: CalendarMonth) => void; date: CalendarDate; }> = ({ content }) => {
    const { locale } = useLocale();
    const { date } = content;
    return (
        <div
            onClick={(event) => event.stopPropagation() }
            className={ styles.wrap }
        >
            <Container>
                <header
                    className={ styles.header }
                >
                    <div
                        className={ styles.dateNav }
                    >
                        <div>
                            <span
                                className={ styles.dateMoveIcon }
                            >
                                {
                                    "<"
                                }
                            </span>
                        </div>
                        <div
                            className={ styles.dateTextBox }
                        >
                            <span
                                className={ styles.dateText }
                            >
                                {
                                    toDateString(
                                        date,
                                        locale,
                                    )
                                }
                            </span>
                        </div>
                        <div>
                            <span
                                className={ styles.dateMoveIcon }
                            >
                                {
                                    ">"
                                }
                            </span>
                        </div>
                    </div>
                    <div>
                        asd
                    </div>
                </header>
                <section>
                    {
                        date.date
                    }
                </section>
            </Container>
        </div>
    );
};

export default ScheduleViewer;