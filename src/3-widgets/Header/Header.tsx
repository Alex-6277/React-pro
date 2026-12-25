import { AppBar, Box, Link, Toolbar, Typography } from '@mui/material';
import { ROUTES } from "6-shared/config";

export const Header = () => {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{ borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}
        >
            <Toolbar>
                <Link href={ROUTES.Main} variant="button">
                    <Typography variant="h6" component="h6">
                        Главная
                    </Typography>
                </Link>

                <Box component="nav" sx={{ ml: 'auto' }}>
                    <Link href={ROUTES.Ref} sx={{ mx: 1 }}>
                        6 урок
                    </Link>
                    <Link href={ROUTES.Subscriber} sx={{ mx: 1 }}>
                        Подписка
                    </Link>
                    <Link href={ROUTES.Formik} sx={{ mx: 1 }}>
                        Formik
                    </Link>
                    <Link href={ROUTES.RHF} sx={{ mx: 1 }}>
                        RHF
                    </Link>
                    <Link href={ROUTES.SignUp} sx={{ mx: 1 }}>
                        Регистрация
                    </Link>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
