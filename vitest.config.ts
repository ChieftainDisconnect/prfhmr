// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		globals: true,
		environment: "happy-dom",
		// The cross-realm ArrayBuffer test needs an iframe window.
		environmentOptions: {
			happyDOM: { settings: { enableIframePageLoading: true } },
		},
	},
});
