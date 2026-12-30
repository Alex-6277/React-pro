import { Divider } from '@mui/material';
import { ClickTimer } from '4-features/refExamples/ClickTimer';
import { DebouncedLogger } from '4-features/refExamples/DebouncedLogger';
import { FocusTracker } from '4-features/refExamples/FocusTracker';
import { PreviousInput } from '4-features/refExamples/PreviousInput';
import { WebSocketLogger } from '4-features/refExamples/WebSocketLogger';

export function RefPage() {
    return (
        <div>
            <ClickTimer />
            <Divider variant="middle" sx={{ my: 3 }} />
            <PreviousInput />
            <Divider variant="middle" sx={{ my: 3 }} />
            <DebouncedLogger />
            <Divider variant="middle" sx={{ my: 3 }} />
            <FocusTracker />
            <Divider variant="middle" sx={{ my: 3 }} />
            <WebSocketLogger />
        </div>
    );
}
