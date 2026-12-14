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

/* Check if its an image or not */
export const isValidImage = async (file: File): Promise<boolean> =>
{
    if (!file || file.size === 0) return Promise.resolve(false);

    return new Promise((resolve) =>
    {
        const url = URL.createObjectURL(file);
        const img = new Image();

        img.onload = () =>
        {
            URL.revokeObjectURL(url);
            const isSvg = file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg");
            resolve(isSvg || (img.naturalWidth > 0 && img.naturalHeight > 0));
        };

        img.onerror = () =>
        {
            URL.revokeObjectURL(url);
            resolve(false);
        };

        img.src = url;
    });
};