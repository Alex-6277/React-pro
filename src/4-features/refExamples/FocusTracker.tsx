import { Box, Button, TextField, Typography } from "@mui/material";
import { useRef } from 'react'
import { type FocusTrackerRef } from "4-features/refExamples/model/types";

export function FocusTracker() {
    const firstRef = useRef<HTMLInputElement | null>(null)
    const secondRef = useRef<HTMLInputElement | null>(null)
    const focusRef = useRef<FocusTrackerRef>({ clickCount: 0 })

    function handleFocus() {
        focusRef.current!.clickCount += 1;
        console.warn({ focusCount: focusRef.current!.clickCount })
    }

    function handleClick() {
        firstRef.current?.focus();
    }

    return (
        <Box sx={{ display: "grid", gridTemplateColumns: "max-content", gridTemplateRows: "auto", gap: 1 }}>
            <Typography variant={"h5"}>Компонент FocusTracker</Typography>
            <TextField label={"Первое поле"}
                       autoFocus
                       name={"first"}
                       size={"small"}
                       slotProps={{ htmlInput: { ref: firstRef, onFocusCapture: handleFocus } }}
            />
            <TextField ref={secondRef}
                       label={"Второе поле"}
                       name={"second"}
                       size={"small"}
            />
            <Button variant={'contained'} onClick={handleClick}>Сфокусировать на первом</Button>
        </Box>
    );
}