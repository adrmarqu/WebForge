/* Error messages */
export const error =
{
    400:
    {
        file_json: "Error: El archivo seleccionado no es un JSON válido.",
        file_favicon: "Error: El archivo subido no es una imagen."
    },
    404:
    {
        tpl: "Error: Esa plantilla no existe en el servidor."
    },
    413:
    {
        size: "Error: El archivo es demasiado grande. Máximo permitido de 1MB."
    },
    500:
    {
        read: "Error al leer el archivo. Intentalo de nuevo.",
        read_image: "Error al subir la imagen. Intentalo de nuevo."
    }
};