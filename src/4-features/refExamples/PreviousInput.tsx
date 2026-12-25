import { Box, TextField, Typography } from "@mui/material";
import { type ChangeEvent, useState } from "react";
import { usePrevValue } from "6-shared/lib";

export function PreviousInput() {
    const [value, setValue] = useState('');
    const prevValue = usePrevValue(value)

    function handleChange({ target: { value: newValue } }: ChangeEvent<HTMLInputElement>) {
        setValue(newValue)
    }

    return (
        <Box>
            <Typography variant={"h5"}>Компонент PreviousInput</Typography>
            <TextField label={"Введите значение"}
                       name={"someValue"}
                       size={"small"}
                       value={value}
                       helperText={`Предыдущее значение: ${prevValue}`}
                       onChange={handleChange}/>
        </Box>
    );
}