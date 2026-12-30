import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import { App } from '1-app/App';
import { FormikPage } from '2-pages/Formik';
import { MainPage } from '2-pages/Main';
import { NotFoundPage } from '2-pages/NotFound';
// import { RHFPage } from '2-pages/RHF';
import { RefPage } from '2-pages/Ref/RefPage';
import { SignInPage } from '2-pages/SignIn';
import { SignOutPage } from '2-pages/SignOut';
import { SignUpPage } from '2-pages/SignUp';
import { SubscriberPage } from '2-pages/Subscriber';
import { TaskPage } from '2-pages/task';
import { ROUTES } from '6-shared/config';
import { useContextAuthStrategy } from '6-shared/lib/useContextAuthStrategy';
import { ProtectionWrapper, withProtection } from '6-shared/ui';

const SubscriberPageWithProtection = withProtection(SubscriberPage, useContextAuthStrategy);
const RHFPage = lazy(() => import('2-pages/RHF/ui'));

export const router = createBrowserRouter([
    {
        path: ROUTES.Main,
        element: <App />,
        children: [
            {
                index: true,
                element: <MainPage />,
            },
            {
                path: ROUTES.Task,
                element: <TaskPage />,
            },
            {
                path: ROUTES.Subscriber,
                element: <SubscriberPageWithProtection />,
            },
            {
                path: ROUTES.Ref,
                element: <RefPage />,
            },
            {
                path: ROUTES.Formik,
                element: <FormikPage />,
            },
            {
                path: ROUTES.RHF,
                element: (
                    <ProtectionWrapper useAuthStrategy={useContextAuthStrategy}>
                        <RHFPage />
                    </ProtectionWrapper>
                ),
            },
            {
                path: ROUTES.SignUp,
                element: <SignUpPage />,
            },
            {
                path: ROUTES.SignIn,
                element: <SignInPage />,
            },
            {
                path: ROUTES.SignOut,
                element: <SignOutPage />,
            },
            {
                path: ROUTES.NotFound,
                element: <NotFoundPage />,
            },
        ],
    },
]);
