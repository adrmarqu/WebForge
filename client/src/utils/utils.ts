/* Clean date */
export const cleanDate = (time: string, hour: boolean): string =>
{
    if (!time) return "";

    const date = new Date(time);
    if (Number.isNaN(date.getTime())) return time;

    return date.toLocaleString("es-ES",
    {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        ...(hour ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
};