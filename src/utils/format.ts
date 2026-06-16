export function extractSubstring(inputString: string, length = 11) {
    if (inputString.length <= length) {
        return inputString;
    }
    return inputString.slice(0, length);
}