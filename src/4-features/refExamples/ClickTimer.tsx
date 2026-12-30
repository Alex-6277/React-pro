import { Box, Button, Typography } from '@mui/material';
import { useLayoutEffect, useRef } from 'react';
import type { ClickDataRef } from '4-features/refExamples/model/types';

export function ClickTimer() {
    const clickDataRef = useRef<ClickDataRef>({
        clickCount: 0,
        startTime: null,
    });

    useLayoutEffect(() => {
        clickDataRef.current.startTime = Date.now();
    }, []);

    const handleClick = () => {
        clickDataRef.current.clickCount += 1;
        console.info({
            clickCount: clickDataRef.current.clickCount,
            startTime: Date.now() - (clickDataRef.current.startTime || 0),
        });
        clickDataRef.current.startTime = Date.now();
    };

    return (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'max-content', gridTemplateRows: 'auto', gap: 1 }}>
            <Typography variant={'h5'}>Компонент ClickTimer</Typography>
            <Button variant={'contained'} onClick={handleClick}>
                Нажать
            </Button>
            {/*<Typography>{`Количество нажатий: ${clickDataRef.current.clickCount}`}</Typography>*/}
            {/*<Typography>{`Время с последнего нажатия: ${Date.now() - clickDataRef.current.startTime} мс`}</Typography>*/}
        </Box>
    );
}
