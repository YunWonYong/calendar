import type { FC, PointerEvent } from "react";
import { memo, useEffect, useRef, useState } from "react";

import { trackClickAndPreventDefault, trackPinterAndPreventDefault } from "@/analytics/button";
import Button, { CloseButton } from "@/components/Button";
import ModalDialog from "@/components/dialog/modal/ModalDialog";
import { MODAL_DIALOG_PRESENTATION_TYPE } from "@/domains/dialog/modal/modalDialog";

import styles from "./YearPickerModal.module.css";

const EVENT_PREFIX = "CALENDAR_YEAR_PICKER";

type YearState = {
    previous: number;
    current: number;
    next: number;
    initialYear: number;
};

type YearMoveModalProps = {
    currentYear: number;
    changeYear: (year: number) => void;
    closeModal: () => void;
};

const MODAL_PRESENTATION_TYPE = {
    desktop: MODAL_DIALOG_PRESENTATION_TYPE.DESKTOP.INHERIT,
    mobile: MODAL_DIALOG_PRESENTATION_TYPE.MOBILE.INHERIT,
} as const;

const YearPickerModal: FC<YearMoveModalProps> = memo((props) => {
    const [state, setState] = useState<YearState>(() => {
        return {
            previous: props.currentYear - 1,
            current: props.currentYear,
            next: props.currentYear + 1,
            initialYear: props.currentYear,
        };
    });

    const handleYearSelect = (year: number) => {
        props.changeYear(year);
    };

    const nextYearMove = () => {
        setState((old) => {
            return {
                ...old,
                previous: old.current,
                current: old.current + 1,
                next: old.current + 2,
            };
        });
    };

    const previousYearMove = () => {
        setState((old) => {
            return {
                ...old,
                previous: old.current - 2,
                current: old.current - 1,
                next: old.current,
            };
        });
    };

    const handleYearReset = () => {
        setState({
            initialYear: props.currentYear,
            previous: props.currentYear - 1,
            current: props.currentYear,
            next: props.currentYear + 1,
        });
    };

    return (
        <ModalDialog
            presentationType={ MODAL_PRESENTATION_TYPE }
        >
            <YearPicker 
                state={ state }
                handleYearSelect={ handleYearSelect }
                handlePreviousYear={ previousYearMove }
                handleNextYear={ nextYearMove }
                handleYearReset={ handleYearReset }
                closeModal={ props.closeModal }
            />
        </ModalDialog>
    );
});

type YearPickerProps = {
    state: YearState;
    handleYearSelect: (year: number) => void;
    handleNextYear: () => void;
    handlePreviousYear: () => void;
    handleYearReset: () => void;
    closeModal: () => void;
};

const YearPicker: FC<YearPickerProps> = ({ state, handleYearSelect, handleNextYear, handlePreviousYear, handleYearReset, closeModal }) => {
    return (
        <section
            className={ styles.wrap }
            onClick={(event) => event.stopPropagation()}
        >
            <article
                className={ styles.picker }
            >
                
                <YearPickerMoveIcon 
                    direction="UP"
                    onMove={ handlePreviousYear }
                />
                <div
                    onClick={(event) => {
                        if (state.initialYear === state.previous) {
                            handlePreviousYear();
                            return;
                        }

                        trackClickAndPreventDefault(
                            event,
                            `${EVENT_PREFIX}@${state.initialYear}=>${state.previous}`,
                            () => handleYearSelect(state.previous)
                        )
                    }}
                >
                    <span
                        className={ styles.previous }
                    >
                        {
                            state.previous
                        }
                    </span>
                </div>
                <div>
                    <span
                        className={ styles.current }
                        onClick={(event) => {
                            if (state.initialYear === state.current) {
                                closeModal();
                                return;
                            }

                            trackClickAndPreventDefault(
                                event,
                                `${EVENT_PREFIX}@${state.initialYear}=>${state.current}`,
                                () => handleYearSelect(state.current)
                            )
                        }}
                    >
                        {
                            state.current
                        }
                    </span>
                </div>
                <div
                    onClick={(event) => {
                        if (state.initialYear === state.next) {
                            handleNextYear();
                            return;
                        }

                        trackClickAndPreventDefault(
                            event,
                            `${EVENT_PREFIX}@${state.initialYear}=>${state.next}`,
                            () => handleYearSelect(state.next)
                        )
                    }}
                >
                    <span
                        className={ styles.next }
                    >
                        {
                            state.next
                        }
                    </span>
                </div>
                <YearPickerMoveIcon 
                    direction="DOWN"
                    onMove={ handleNextYear }
                />
            </article>
            <footer
                className={ styles.footer }
            >
                <CloseButton 
                    eventName={ `${EVENT_PREFIX}_MODAL_CLOSE` }
                    onClick={ closeModal }
                />
                <Button 
                    eventName={ `${EVENT_PREFIX}_RESET` }
                    onClick={ handleYearReset }
                    title="초기화"
                />
            </footer>
        </section>
    );
};

const YearPickerMoveIcon: FC<{ direction: "UP" | "DOWN"; onMove: () => void; }> = memo(({ direction, onMove }) => {
    const intervalIdRef = useRef<ReturnType<typeof setInterval>>(undefined);
    const intervalDelayRef = useRef<number>(200);
    useEffect(() => {
        return () => {
            if (intervalIdRef.current !== undefined) {
                clearInterval(intervalIdRef.current);
            }
        };
    }, []);

    const startYearMove = (event: PointerEvent<HTMLSpanElement>) => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
        }

        trackPinterAndPreventDefault(
            event,
            `${EVENT_PREFIX}_${direction}_MOVE_ICON_TICK_START`,
            () => {
                const startTickMs = Date.now();
                
                const fn = () => {
                    onMove();

                    if (intervalDelayRef.current === 10) {
                        return;
                    }

                    const holdingSc = Math.floor((Date.now() - startTickMs) / 1000);

                    if (holdingSc > 2) {
                        if (intervalIdRef.current) {
                            clearInterval(intervalIdRef.current);
                        }

                        let tickMs = 100;

                        if (holdingSc > 6) {
                            tickMs = 50;
                        } else if (holdingSc > 4)  {
                            tickMs = 10;
                        }
 
                        intervalDelayRef.current = tickMs;
                        intervalIdRef.current = setInterval(fn, intervalDelayRef.current);
                    }
                };
        
                intervalIdRef.current = setInterval(fn, intervalDelayRef.current);
                onMove();
            }
        )
    };

    const stopYearMove = (event: PointerEvent<HTMLSpanElement>) => {
        if (intervalIdRef.current) {
            trackPinterAndPreventDefault(
                event,
                `CALENDAR_YEAR_PICKER_${direction}_MOVE_ICON_TICK_STOP`,
                () => {
                    clearInterval(intervalIdRef.current);
                    intervalIdRef.current = undefined;
                },
            );
        }

        intervalDelayRef.current = 200;
    };

    return (
        <span
            className={ styles.moveIcon }
            onPointerDown={ startYearMove }
            onPointerUp={ stopYearMove }
            onPointerCancel={ stopYearMove }
            onPointerLeave={ stopYearMove }
            onContextMenu={(event) => event.preventDefault()}
        >
            {
                direction === "UP"
                    ?   "▲"
                    :   "▼"
            }
        </span>
    );
});

export default YearPickerModal;