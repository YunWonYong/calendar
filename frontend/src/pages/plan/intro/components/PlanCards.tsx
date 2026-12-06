import type { FC } from "react";

import type { PlanData } from "@/domains/plan/planContextType";
import type { PlanIntroUserData } from "@/domains/plan/planType";

type PlanCardsProps = {
    userPlanInfo: PlanIntroUserData; 
    planItems: PlanData[];
    cardsClass?: string;
    cardClass?: string;
};

const PlanCards: FC<PlanCardsProps> = (props) => {
    const { planItems } = props;
    const { cardsClass = "", cardClass = "" } = props;
    return (
        <ul
            className={ cardsClass }
        >
            {
                planItems.map((item) => {
                    return (
                        <PlanCard 
                            key={ item.planId }
                            cardClass={ cardClass }
                        />
                    );
                })
            }
        </ul>
    );
};

type PlanCardProps = {
    cardClass: string;
};

const PlanCard: FC<PlanCardProps> = ({ cardClass }) => {
    return (
        <li
            className={ cardClass }
        >
            <header>
                <h3>
                    
                </h3>
            </header>
            <Benefits />
        </li>
    );
};

const Benefits: FC<{}> = () => {
    return (
        <div>

        </div>
    );
};


export default PlanCards;