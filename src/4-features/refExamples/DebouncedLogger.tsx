import { Box, TextField, Typography } from "@mui/material";
import { type ChangeEvent, useRef } from "react";

export function DebouncedLogger() {

    const timeoutRef = useRef<number>(-1)

    const handleChange = ({ target }: ChangeEvent<HTMLInputElement>) => {
        // ref.current.timeoutId = setTimeout(() => {
        //     console.log({ text: target.value })
        // }, 1000);
        const value = target.value;
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            console.log('DebouncedLogger значение value:', value);
        }, 1000);
    }

    return (
        <Box>
            <Typography variant={"h5"}>Компонент DebouncedLogger</Typography>
            <TextField label={"Введите значение"}
                       name={"someValue"}
                       size={"small"}
                       onChange={handleChange}/>
        </Box>
    );
}