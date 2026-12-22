import type { RouteObject } from "react-router-dom";

import PlanIntro from "@/pages/plan/intro/PlanIntro";


const PlanRoutes: RouteObject[] = [
    {
        path: "/plan",
        element: <PlanIntro />
    }
];

export default PlanRoutes;