import { Box, Button, Modal } from '@mui/material';
import { useFormState } from 'react-hook-form';
import { useBlocker } from 'react-router';

import { FORMS_LS_KEY } from '6-shared/config';
import { clearLS } from '6-shared/lib';
import { FORM_LS_KEY } from '../config';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    pt: 2,
    px: 4,
    pb: 3,
};

export const LostDataModal = () => {
    const { isDirty, isSubmitting } = useFormState();
    const blocker = useBlocker(isDirty && !isSubmitting);
    const handleClose = () => blocker.reset?.();

    const leavePageHandler = () => {
        clearLS({
            key: FORMS_LS_KEY,
            subTitle: FORM_LS_KEY,
        });

        blocker.proceed?.();
    };

    return (
        <Modal
            open={blocker.state === 'blocked'}
            onClose={handleClose}
            aria-labelledby="child-modal-title"
            aria-describedby="child-modal-description"
        >
            <Box sx={{ ...style, width: 600 }}>
                <h2 id="child-modal-title">Вы уверены что хотите покинуть страницу?</h2>
                <p id="child-modal-description">Введенная информация будет утеряна</p>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button onClick={handleClose} sx={{ mx: 1 }}>
                        Остаться
                    </Button>
                    <Button sx={{ mx: 1 }} variant="contained" color="error" onClick={leavePageHandler}>
                        Уйти
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};
