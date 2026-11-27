// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * loops over `expected.length` so timing never depends on input length
 *
 * @internal
 */
export function constantTimeEqual(input: string, expected: string): boolean {
	let difference = input.length ^ expected.length;
	for (let i = 0; i < expected.length; i++) {
		difference |= input.charCodeAt(i) ^ expected.charCodeAt(i);
	}
	return difference === 0;
}
