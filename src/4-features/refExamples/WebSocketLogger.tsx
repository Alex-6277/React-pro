import { Circle, Send } from '@mui/icons-material';
import { Box, Button, Typography } from '@mui/material';
import { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';

export function WebSocketLogger() {
    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        socketRef.current = new WebSocket('wss://example.com/chat');
        socketRef.current.onmessage = (event) => {
            const message = JSON.parse(event.data);
            console.info('Новое сообщение:', message);
        };
        return () => {
            socketRef.current?.close();
        };
    }, []);

    const sendMessage = (text: string) => {
        if (socketRef.current?.readyState === WebSocket.OPEN) {
            socketRef.current?.send(JSON.stringify({ type: 'chat', text }));
        } else {
            toast.error('нет соединения');
        }
    };

    return (
        <Box>
            <Typography variant={'h5'}>Компонент WebSocketLogger</Typography>
            <Box
                sx={{
                    my: 1,
                    display: 'grid',
                    gridTemplateColumns: 'max-content 20px',
                    gridTemplateRows: 'auto',
                    gap: 1,
                }}
            >
                <Typography variant={'body1'}>Статус соединения: </Typography>
                <Circle color={socketRef.current?.readyState !== WebSocket.OPEN ? 'error' : 'primary'}/>
            </Box>
            <Button variant={'contained'} onClick={() => sendMessage('Соединение создал!')}>
                <Send/>
            </Button>
        </Box>
    );
}
