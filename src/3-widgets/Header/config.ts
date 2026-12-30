import { ROUTES } from '6-shared/config';
import type { HeaderLink } from './model';

export const AUTHORIZED_LINKS: HeaderLink[] = [
    {
        href: ROUTES.Ref,
        title: 'useRef',
    },
    {
        href: ROUTES.Subscriber,
        title: 'Подписка',
    },
    {
        href: ROUTES.Formik,
        title: 'Formik',
    },
    {
        href: ROUTES.RHF,
        title: 'RHF',
    },
    {
        href: ROUTES.SignOut,
        title: 'Выйти',
    },
];

export const UNAUTHORIZED_LINKS: HeaderLink[] = [
    {
        href: ROUTES.SignUp,
        title: 'Регистрация',
    },
    {
        href: ROUTES.SignIn,
        title: 'Войти',
    },
];
