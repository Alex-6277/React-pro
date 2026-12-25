import { createBrowserRouter } from 'react-router';
import { App } from '1-app/App';
import { FormikPage } from '2-pages/Formik';
import { MainPage } from '2-pages/Main';
import { NotFoundPage } from '2-pages/NotFound';
import { RHFPage } from '2-pages/RHF';
import { TaskPage } from "2-pages/task";
import { SignUpPage } from "2-pages/SignUp";
import { ROUTES } from "6-shared/config";
import { SubscriberPage } from "2-pages/SubscriberPage";
import { RefPage } from "2-pages/Ref/RefPage";

export const router = createBrowserRouter([
    {
        path: ROUTES.Main,
        element: <App/>,
        children: [
            {
                index: true,
                element: <MainPage/>,
            },
            {
                path: ROUTES.Task,
                element: <TaskPage/>,
            },
            {
                path: ROUTES.Subscriber,
                element: <SubscriberPage/>,
            },
            {
                path: ROUTES.Ref,
                element: <RefPage/>,
            },
            {
                path: ROUTES.Formik,
                element: <FormikPage/>,
            },
            {
                path: ROUTES.RHF,
                element: <RHFPage/>,
            },
            {
                path: ROUTES.SignUp,
                element: <SignUpPage/>,
            },
            {
                path: ROUTES.NotFound,
                element: <NotFoundPage/>,
            },
        ],
    },
]);
