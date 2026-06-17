/**
 * Cleans currency strings or messy numbers into valid floats.
 * Handles: "$1,200.50", "£50", "1.000,50" (if needed), etc.
 */
export const sanitizeAmount = (val: unknown): number => {
	// If it's already a number, just return it
	if (typeof val === 'number') return val;

	// If it's null, undefined, or empty, return 0
	if (val === null || val === undefined || val === '') return 0;

	// Convert to string and scrub
	const clean = String(val)
		.replace(/[^0-9.-]+/g, '') // Remove everything except digits, dots, and dashes
		.trim();

	const parsed = parseFloat(clean);

	// If the result is NaN (like scrubbing the word "None"), return 0
	return isNaN(parsed) ? 0 : parsed;
};

/**
 * Ensures we always have a valid Date object.
 * If the input is garbled, it defaults to the current timestamp.
 */
export const sanitizeDate = (val: unknown): Date => {
	if (val instanceof Date) return val;

	if (val === null || val === undefined || val === '') return new Date();

	const d = new Date(val as string | number);

	// Check if the date is "Invalid Date"
	return isNaN(d.getTime()) ? new Date() : d;
};
