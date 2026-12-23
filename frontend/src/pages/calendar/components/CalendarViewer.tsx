import { useState, type FC } from "react";

import CalendarBody from "../layout/CalendarBody";
import CalendarHeader from "../layout/CalendarHeader";

import styles from "./CalendarViewer.module.css";

import ModalDialog from "@/components/dialog/modal/ModalDialog";
import Overlay from "@/components/overlay/Overlay";
import type { CalendarContextMonths } from "@/domains/calendar/calendarContext";
import type { CalendarInteractionType } from "@/domains/calendar/calendarLayout";
import type { CalendarCurrentDate, CalendarDate, CalendarEventCounts, CalendarMonth } from "@/domains/calendar/calendarType";
import { Month_1_To_12 } from "@/domains/lib/date";
import { toMonth_1_To_12 } from "@/lib/calendar/calendar";

type CalendarViewerProps = {
    info: CalendarContextMonths;
    selectedDate: CalendarDate | null;
    weekdayTexts: string[];
    eventCounts: CalendarEventCounts;
} & CalendarInteractionType;

type CalendarMoveModalType = "year" | "month";

const CalendarViewer: FC<CalendarViewerProps> = (props) => {
    const [modalType, setModalType] = useState<CalendarMoveModalType | undefined>(undefined);
    const { isActive, info, handles } = props;
    const { current } = info;
    
    const openYearMoveModal = () => {
        setModalType("year");
    };

    const openMonthMoveModal = () => {
        setModalType("month");
    };

    const closeModal = () => {
        setModalType(undefined);
    };

    return (
        <div className={ styles.wrap }>
            <CalendarHeader
                { ...props }
                openYearMoveModal={ openYearMoveModal }
                openMonthMoveModal={ openMonthMoveModal }
            />

            <CalendarBody
                current={ current }
                weekdayTexts={ props.weekdayTexts }
                isActive={ props.isActive }
                selectDateHandle={ props.handles? props.handles.selectDate: null }
                eventCounts={ props.eventCounts }
            />

            {
                isActive && modalType &&
                    <CalendarMoveModal 
                        modalType={ modalType }
                        current={ current }
                        closeModal={ closeModal }
                        jumpMonth={ handles.jumpMonth }
                    />
            }
        </div>
    );
};

type CalendarMoveModalProps = {
    modalType: CalendarMoveModalType;
    current: CalendarCurrentDate;
    jumpMonth: (date: CalendarMonth) => void;
    closeModal: () => void;
};

const CalendarMoveModal: FC<CalendarMoveModalProps> = ({ modalType, current, jumpMonth, closeModal }) => {
    
    const changeYear = (year: number) => {
        if (year !== current.year) {
            jumpMonth({
                ...current,
                year,
            });
        }

        closeModal();
    };

    const changeMonth = (month: Month_1_To_12) => {
        if (month !== current.month) {
            jumpMonth({
                ...current,
                month,
            });
        }

        closeModal();
    };
    
    return (
        <Overlay>
            <div
                className={ styles.modalWrap }
            >
                {
                    modalType === "year"
                        ?   <YearMoveModal 
                                currentYearText={ current.yearText }
                                changeYear={ changeYear }
                            />
                        :   <MonthMoveModal 
                                currentMonthText={ current.monthText }
                                changeMonth={ changeMonth }
                            />
                }
            </div>
        </Overlay>
    );
};

type YearMoveModalProps = {
    currentYearText: string;
    changeYear: (year: number) => void;
};

const YearMoveModal: FC<YearMoveModalProps> = () => {
    return (
        <ModalDialog>
            asd
        </ModalDialog>
    );
};

const MONTH_LIST: { month: Month_1_To_12; monthText: string; }[][] = [
    [ 
        { month: toMonth_1_To_12(1), monthText: "01" },
        { month: toMonth_1_To_12(2), monthText: "02" },
        { month: toMonth_1_To_12(3), monthText: "03" },
        { month: toMonth_1_To_12(4), monthText: "04" },
    ],
    [
        { month: toMonth_1_To_12(5), monthText: "05" },
        { month: toMonth_1_To_12(6), monthText: "06" },
        { month: toMonth_1_To_12(7), monthText: "07" },
        { month: toMonth_1_To_12(8), monthText: "08" },
    ],
    [
        { month: toMonth_1_To_12(9), monthText: "09" },
        { month: toMonth_1_To_12(10), monthText: "10" },
        { month: toMonth_1_To_12(11), monthText: "11" },
        { month: toMonth_1_To_12(12), monthText: "12" },
    ],
];

type MonthMoveModalProps = {
    currentMonthText: string;
    changeMonth: (month: Month_1_To_12) => void;
};

const MonthMoveModal: FC<MonthMoveModalProps> = ({ currentMonthText, changeMonth }) => {
    return (
        <ModalDialog>
            <div
                className={ styles.monthWrap }
            >
                {
                    MONTH_LIST.map((months, index) => {
                        return (
                            <div
                                key={ `month-row-${index}` }
                                className={ styles.monthRow }
                            >
                                {
                                    months.map(({ month, monthText }) => {
                                        return (
                                            <span
                                                key={ `month-${monthText}` }
                                                onClick={() => {
                                                    changeMonth(month);
                                                }}
                                                className={ styles.monthText }
                                                data-current-month={ currentMonthText === monthText }
                                            >
                                                {
                                                    monthText
                                                }
                                            </span>
                                        );
                                    })
                                }
                            </div>
                        )
                    })
                }
            </div>
        </ModalDialog>
    );
};

export default CalendarViewer;