export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://api.anthropic.com/api/desktop/win32/x64/msix/latest/redirect',
			'https://api.anthropic.com/api/desktop/win32/arm64/msix/latest/redirect',
			'https://api.anthropic.com/api/desktop/win32/x64/exe/latest/redirect',
			'https://api.anthropic.com/api/desktop/win32/arm64/exe/latest/redirect',
		],
		regex: /\/releases\/win32\/(?:x64|arm64)\/(\d+(?:\.\d+)+)\/Claude-[0-9a-f]+\.(?:exe|msix)$/i,
	},
});
