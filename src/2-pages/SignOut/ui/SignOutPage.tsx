import { useLayoutEffect } from 'react';
import { useNavigate } from 'react-router';
import { ROUTES } from '6-shared/config';
import { useAuthContext } from '6-shared/model/authContext';

export const SignOutPage = () => {
    const { logout } = useAuthContext();
    const navigate = useNavigate();

    useLayoutEffect(() => {
        logout();
        navigate(ROUTES.Main);
    }, [logout, navigate]);

    return null;
};
