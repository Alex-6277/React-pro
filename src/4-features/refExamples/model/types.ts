export interface ClickDataRef {
    startTime: number | null;
    clickCount: number;
}

export interface SomeValueRef {
    current: string | null;
    prev: string | null;
}

export interface FocusTrackerRef {
    clickCount: number;
}

export interface DebouncedLoggerRef {
    timerId?: number;
    timeoutId: number;
}
