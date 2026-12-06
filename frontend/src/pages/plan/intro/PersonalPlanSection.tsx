import type { FC } from "react";

import { PLAN_CATEGORY, type PlanIntroUserData } from "@/domains/plan/planType";

import PlanCards from "./components/PlanCards";

import styles from "./PlanSection.module.css";

import type { PlanData } from "@/domains/plan/planContextType";

const PersonalPlanSection: FC<{ userPlanInfo: PlanIntroUserData; personalPlans: PlanData[]; }> = ({ userPlanInfo, personalPlans }) => {
    return (
        <section
            id={ `${PLAN_CATEGORY.PERSONAL}_SECTION` }
            className={ styles.section }
        >
            Personal section
            <PlanCards 
                userPlanInfo={ userPlanInfo }
                planItems={ personalPlans }
            />
        </section>
    );
};

export default PersonalPlanSection;