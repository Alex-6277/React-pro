export interface FormValues {
    firstName: string;
    isMiddleNameRequired: boolean;
    middleName?: string;
    lastName: string;
    skills: { id: string; value: string }[];
}
