import type { FilterType } from '6-shared/ui/filterButton'

export const config = {
    dict: {
        "all": "Все",
        "completed": "Только завершенные",
        "incomplete": "Только незавершенные"
    } as Record<FilterType, string>
}