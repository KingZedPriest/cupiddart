export function extractSubstring(inputString: string, length = 40) {
	if (inputString.length <= length) {
		return inputString;
	}
	return inputString.slice(0, length);
}