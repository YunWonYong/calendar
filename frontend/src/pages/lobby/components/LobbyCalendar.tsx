import useCalendar from "@/hooks/calendar/UseCalendar";
import CalendarViewer from "@/pages/calendar/components/CalendarViewer";

import styles from "./LobbyCalendar.module.css";

const LobbyCalendar = () => {
    const { info, selectedDate, weekdayTexts, handles } = useCalendar();
    return (
        <div
            className={ styles.wrap }
        >
            <section
                className={ styles.calendarSection }
            >
                <CalendarViewer 
                    info={ info }
                    weekdayTexts={ weekdayTexts }
                    isActive={ true }
                    selectedDate={ selectedDate }
                    handles={ handles }
                    eventCounts={ {} }
                />
            </section>
            <section
                className={ styles.dashboardSection }
            >
                <article
                    className={ `${styles.dashboardCard} ${styles.eventCard}` }
                >

                </article>
                <article
                    className={ `${styles.dashboardCard} ${styles.householdBudgetCard}` }
                >
                    <div>
                        <header>
                            <h3>
                                이번 달
                            </h3>
                        </header>
                        <div>
                            <p>
                                <span>
                                    입금
                                </span>
                                <span>
                                    10,110,000
                                </span>
                            </p>
                            <p>
                                <span>
                                    출금
                                </span>
                                <span>
                                    7,232,230
                                </span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <header>
                            <h3>
                                이번 주
                            </h3>
                        </header>
                        <div>
                            <p>
                                <span>
                                    입금
                                </span>
                                <span>
                                    321,000
                                </span>
                            </p>
                            <p>
                                <span>
                                    출금
                                </span>
                                <span>
                                    156,320
                                </span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <header>
                            <h3>
                                오늘
                            </h3>
                        </header>
                        <div>
                            <p>
                                <span>
                                    입금
                                </span>
                                <span>
                                    0
                                </span>
                            </p>
                            <p>
                                <span>
                                    출금
                                </span>
                                <span>
                                    56,320
                                </span>
                            </p>
                        </div>
                    </div>
                </article>
                <article
                    className={ `${styles.dashboardCard} ${styles.todoCard}` }
                >

                </article>
            </section>
        </div>
    );
};

export default LobbyCalendar;