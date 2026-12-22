import type { RouteObject } from "react-router-dom";
import { createBrowserRouter } from "react-router-dom";

import RootPathAccessGuard from "@/guards/RootPathAccessGuard";
import RootLayout from "@/layout/RootLayout";
import NotFoundPage from "@/not-found/NotFoundPage";

import LandingRoutes from "./LandingRoute";
import LoginRoutes from "./LoginRoute";
import PlanRoutes from "./PlanRoute";
import ProtectedRoutes from "./ProtectedRoutes";

const routes: RouteObject[] = [
    {
        element: <RootLayout />,
        children: [
            {
                path: "/",
                element: <RootPathAccessGuard />
            },
            ...ProtectedRoutes,
            ...LoginRoutes,
            ...LandingRoutes,
            ...PlanRoutes,
            {
                path: "*",
                element: <NotFoundPage />,
            },
        ]
    }
];

const router = createBrowserRouter(routes);

export default router;