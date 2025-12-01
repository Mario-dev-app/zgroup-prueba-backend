export const toUTC5 = (date: Date) => {
    // UTC-5 => restamos 5 horas
    return new Date(date.getTime() - (5 * 60 * 60 * 1000));
}