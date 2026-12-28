import { useCallback } from "react";

import ScheduleViewer from "@/components/calendar/ScheduleViewer";
import { MODAL_DIALOG_PRESENTATION_TYPE } from "@/domains/dialog/modal/modalDialog";
import useCalendar from "@/hooks/calendar/UseCalendar";
import useGlobalModalDialog from "@/hooks/dialog/modal/UseGlobalModalDialog";
import CalendarViewer from "@/pages/calendar/components/CalendarViewer";

import styles from "./LobbyCalendar.module.css";

import type { CalendarSelectDateHandleType } from "@/domains/calendar/calendarContext";

const LobbyCalendar = () => {
    const { info, selectedDate, weekdayTexts, handles } = useCalendar();
    const { openModal, closeModal } = useGlobalModalDialog();
    const selectDate = useCallback<CalendarSelectDateHandleType>((date) => {
        if (date === null) {
            closeModal();
        }

        handles.selectDate(date);
        openModal(
            ScheduleViewer,
            {
                date,
                jumpMonth: handles.jumpMonth,
            },
            {
                isOverlayClickClose: true,
                presentationType: {
                    desktop: MODAL_DIALOG_PRESENTATION_TYPE.DESKTOP.FIT_CONTENT,
                    mobile: MODAL_DIALOG_PRESENTATION_TYPE.MOBILE.BOTTOM_SHEET,
                },
                positionCenter: true,
                defaultPadding: false,
            }
        );
    }, [handles, openModal, closeModal]);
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
                    handles={{
                        ...handles,
                        selectDate
                    }}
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