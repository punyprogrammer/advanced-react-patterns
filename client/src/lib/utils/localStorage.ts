// Helper function to get item with a given key 
export function getItem<T>(key: string): T | null {
    try {
        const item = localStorage.getItem(key);

        if (item === null) {
            return null;
        }

        return JSON.parse(item) as T;
    } catch (error) {
        console.error(
            `Error getting item with key ${key} from localStorage`,
            error
        );
        return null;
    }
}

// Helper function to setItem with key and value 
export function setItem<T>(key: string, value: T): boolean {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(
            `Error setting localStorage item "${key}"`,
            { value, error }
        );
        return false;
    }
}