import { PLAN_CATEGORY } from "@/domains/plan/planType";

import styles from "./PlanSection.module.css";

const FamilyPlanSection = () => {
    return (
        <section
            id={ `${PLAN_CATEGORY.FAMILY}_SECTION` }
            className={ styles.section }
        > 
            famliySection
        </section>
    );
};

export default FamilyPlanSection;