import {
    createBrowserRouter,
    RouterProvider,
} from "react-router";
import HomeLayouts from "../layouts/HomeLayouts/HomeLayouts";
import Home from "../pages/Home/Home";

import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Loading from "../components/Loading/Loading";

import Forbidden from "../components/Forbidden";
import ProjectDetails from "../components/Home/ProjectDetails";



export const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayouts,
        hydrateFallbackElement: <Loading></Loading>,
        children: [
            {
                index: true,
                Component: Home,
                errorElement: <ErrorPage />,
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: '/forbidden',
                element: <Forbidden></Forbidden>
            },
            {
                path: '/project-details/:id',
                element: <ProjectDetails></ProjectDetails>
            }
        ]
    },
]);