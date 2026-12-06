import { type FC, useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Button from "@/components/Button";
import Header from "@/components/layout/Header";
import { PLAN_CATEGORY, PLAN_INTRO_NAV_BUTTON_TEXT } from "@/domains/plan/planType";
import useLocale from "@/hooks/locale/useLocale";

import styles from "./PlanIntroHeader.module.css";

import type { LocaleType } from "@/domains/locale/locale";
import type { PlanCategory } from "@/domains/plan/planType";

const PlanIntroHeader = () => {
    const { locale } = useLocale();
    const nav = useNavigate();
    const [ currentPlanCategory, setCurrentPlanCategory ] = useState<PlanCategory>(PLAN_CATEGORY.PERSONAL);
    useEffect(() => {
        nav(`/plan#${currentPlanCategory}_SECTION`);
    }, [currentPlanCategory, nav]);

    const onClick = useCallback((planCategory: PlanCategory) => {
        setCurrentPlanCategory(planCategory);
    }, [currentPlanCategory]);
    
    return (
        <Header>
            <nav
                className={ styles.nav }
            >
                <NavButton 
                    locale={ locale }
                    planCategory={ PLAN_CATEGORY.PERSONAL }
                    currentPlanCategory={ currentPlanCategory }
                    onClick={ onClick }
                />
                <NavButton 
                    locale={ locale }
                    planCategory={ PLAN_CATEGORY.FAMILY }
                    currentPlanCategory={ currentPlanCategory }
                    onClick={ onClick }
                />
                <NavButton 
                    locale={ locale }
                    planCategory={ PLAN_CATEGORY.ENTERPRISE }
                    currentPlanCategory={ currentPlanCategory }
                    onClick={ onClick }
                />
            </nav>
        </Header>
    );
};

type NavButtonProps = {
    locale: LocaleType;
    planCategory: PlanCategory;
    currentPlanCategory: PlanCategory;
    onClick: (planCategory: PlanCategory) => void;
};

const NavButton: FC<NavButtonProps> = ({ locale, planCategory, currentPlanCategory, onClick }) => {
    const { title, ...props } = useMemo(() => {
        const classList = [ styles.btn ];
        
        switch (planCategory) {
            case PLAN_CATEGORY.PERSONAL:
                classList.push(styles.personal);
                break;
            case PLAN_CATEGORY.FAMILY:
                classList.push(styles.family);
                break;
            case PLAN_CATEGORY.ENTERPRISE:
                classList.push(styles.enterprise);
                break;
        }

        return {
            id: planCategory,
            className: classList.join(" "),
            eventName: `PLAN_INTRO_HEADER_${planCategory}_BTN`,
            title: PLAN_INTRO_NAV_BUTTON_TEXT[locale][planCategory],
        };
    }, [locale, planCategory]);
    return (
        <Button
            {
                ...props
            }
            onClick={ () => onClick(planCategory) }
            data-current-plan-category={ planCategory === currentPlanCategory }
        >
            <span
                className={ styles.btnTitle }
            >
                {
                    title
                }
            </span>
        </Button>
    );
};

export default PlanIntroHeader;