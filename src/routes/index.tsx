import { createBrowserRouter } from "react-router-dom";
import { NotFound } from "@/components";
import { RootLayout } from "@/components/layout";
import { LandingPage, ProjectDetail } from "@/features";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            { index: true, Component: LandingPage },
            { path: "projects/:projectId", Component: ProjectDetail },
            { path: "*", Component: NotFound },
        ],
    },
]);
