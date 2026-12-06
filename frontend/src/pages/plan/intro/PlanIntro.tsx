import { useMemo } from "react";

import Container from "@/components/Container";
import Wrap from "@/components/layout/Wrap";
import { PLAN_TYPES, PLANS } from "@/domains/plan/planType";
import useAuth from "@/hooks/auth/useAuth";
import usePlan from "@/hooks/plan/UsePlan";

import FamilyPlanSection from "./FamilyPlanSection";
import PersonalPlanSection from "./PersonalPlanSection";
import PlanIntroHeader from "./PlanIntroHeader";

import styles from "./PlanIntro.module.css";

import type { PlanIntroUserData } from "@/domains/plan/planType";

const PlanIntro = () => {
    const { userInfo } = useAuth();
    const { plans, planMetadataList } = usePlan();
    const planItems = useMemo(() => {
        return planMetadataList.map((metadata) => {
            return plans[metadata.planType];
        });
    }, [plans, planMetadataList]);
    const userPlanInfo = useMemo<PlanIntroUserData>(() => {
        if (userInfo) {
            return {
                userId: userInfo.id,
                isLogin: true,
                planId: userInfo.planId,
                planType: userInfo.planType
            };
        }

        return {
            userId: 0,
            isLogin: false,
            planId: PLANS.FREE,
            planType: PLAN_TYPES[PLANS.FREE],
        };
    }, [userInfo]);
    return (
        <div
            className={ styles.intro }
        >
            <PlanIntroHeader />
            <Container>
                <Wrap>
                    <PersonalPlanSection 
                        userPlanInfo={ userPlanInfo }
                        personalPlans={ planItems }
                    />
                    <FamilyPlanSection 
                    />
                </Wrap>
            </Container>
        </div>
    );
};

export default PlanIntro;