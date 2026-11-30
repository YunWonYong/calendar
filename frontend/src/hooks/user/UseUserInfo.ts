
import { useMemo } from "react";

import NotInitializedError from "@/lib/context/NotInitializedError";
import { isNullOrUndefined } from "@/lib/validation/validation";

import useAuth from "../auth/useAuth";
import usePlan from "../plan/UsePlan";

const useUserInfo = () => {
    const { plans } = usePlan();
    const { isLoading, userInfo } = useAuth();
    
    const planBenefit = useMemo(() => {
        if (isLoading || isNullOrUndefined(userInfo)) {
            return null;
        }

        if (isNullOrUndefined(plans)|| isNullOrUndefined(plans[userInfo.planType])) {
            return null;
        }

        return plans[userInfo.planType].benefits;
    }, [isLoading, userInfo, plans]);

        
    if (isNullOrUndefined(planBenefit) || isNullOrUndefined(userInfo) || isNullOrUndefined(planBenefit)) {
        throw new NotInitializedError("useUserInfo");
    }

    return {
        userInfo,
        planBenefit,
    };
};

export default useUserInfo;