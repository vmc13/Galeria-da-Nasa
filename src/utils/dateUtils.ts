import { format } from 'date-fns';

export const formatDateForApi = (date: Date) => format(date, 'yyyy-MM-dd');
export const formatDateDisplay = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00'); 
    return format(date, 'dd/MM/yyyy');
};