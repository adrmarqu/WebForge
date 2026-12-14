import { DB_NAME, STORE_NAME } from "../constants/indexedDB";

export type imageType = "favicon" | "image" | "icon";

/* Init */
const openMedia = (): Promise<IDBDatabase> => new Promise((resolve, reject) =>
{
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () =>
    {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME))
            db.createObjectStore(STORE_NAME)
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
});

/* Save an image, key is the id, I can get them again with the id */
export const saveMediaBlob = async (key: string, blob: Blob): Promise<void> =>
{
    const db = await openMedia();

    return new Promise((resolve, reject) =>
    {
        const tx = db.transaction(STORE_NAME, "readwrite");

        tx.objectStore(STORE_NAME).put(blob, key);

        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};

/* Get an image */
export const getMediaBlob = async (key: string): Promise<Blob | undefined> =>
{
    const db = await openMedia();

    return new Promise((resolve, reject) =>
    {
        const tx = db.transaction(STORE_NAME, "readonly");
        const request = tx.objectStore(STORE_NAME).get(key);

        request.onsuccess = () => resolve(request.result as Blob | undefined);
        request.onerror = () => reject(request.error);
    });
};

/* Delete an image */
export const deleteMediaBlob = async (key: string): Promise<void> =>
{
    const db = await openMedia();

    return new Promise((resolve, reject) =>
    {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(key);

        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}