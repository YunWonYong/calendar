import type { FC } from "react";

import styles from "./CalendarHeader.module.css";

import type { CalendarHeaderProps } from "@/domains/calendar/calendarLayout";

const CalendarHeader: FC<CalendarHeaderProps> = ({ info, isActive, handles, openYearMoveModal, openMonthMoveModal }) => {
    const { current, previous, next } = info;
    return (
        <header
            className={ styles.calendarHeader }
        >
            <YearBox 
                yearText={ current.yearText }
                isActive={ isActive }
                openYearMoveModal={ openYearMoveModal }
            />
            <div
                className={ styles.monthWrap }
            >
                <div
                    className={ styles.monthBox }
                    data-is-active={ isActive? "active": "inactive" }
                    onClick={() => {
                        if (isActive && handles) {
                            handles.previousMonth();
                        }
                    }}
                >
                    {
                        previous.monthText
                    }
                </div>
                <div
                    className={ `${styles.monthBox} ${styles.current}` }
                    onClick={() => {
                        if(isActive) {
                            openMonthMoveModal();
                        }
                    }}
                >
                    {
                        current.monthText
                    }
                </div>
                <div
                    className={ styles.monthBox }
                    data-is-active={ isActive? "active": "inactive" }
                    onClick={() => {
                        if (isActive && handles) {
                            handles.nextMonth();
                        }
                    }}
                >
                    {
                        next.monthText
                    }
                </div>
            </div>
        </header>
    );
};


type YearBoxProps = {
    yearText: string;
    isActive: boolean;
    openYearMoveModal: () => void;
};

const YearBox: FC<YearBoxProps> = ({ yearText, isActive, openYearMoveModal }) => {
    return (
        <div
            className={ styles.yearBox }
        >
            <span
                className={ styles.yearText }
                data-is-active={ isActive? "active": "inactive" }
                onClick={() => {
                    if (isActive) {
                        openYearMoveModal();
                    }
                }}
            >
                {
                    yearText
                }
            </span>
        </div>
    );
};

export default CalendarHeader;