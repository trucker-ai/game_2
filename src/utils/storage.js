export function setStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    }
    catch (e) {
        console.error('Storage set error:', e);
    }
}
export function getStorage(key, defaultValue) {
    try {
        const data = localStorage.getItem(key);
        if (data === null) {
            return defaultValue;
        }
        return JSON.parse(data);
    }
    catch (e) {
        console.error('Storage get error:', e);
        return defaultValue;
    }
}
export function removeStorage(key) {
    try {
        localStorage.removeItem(key);
    }
    catch (e) {
        console.error('Storage remove error:', e);
    }
}
export function clearStorage() {
    try {
        localStorage.clear();
    }
    catch (e) {
        console.error('Storage clear error:', e);
    }
}
//# sourceMappingURL=storage.js.map