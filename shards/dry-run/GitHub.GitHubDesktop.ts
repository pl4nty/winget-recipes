export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: [
			'https://central.github.com/deployments/desktop/desktop/latest/win32',
			'https://central.github.com/deployments/desktop/desktop/latest/win32?format=msi',
			'https://central.github.com/deployments/desktop/desktop/latest/win32-arm64',
			'https://central.github.com/deployments/desktop/desktop/latest/win32-arm64?format=msi',
		],
		regex: /releases\/(\d+(?:\.\d+)+)/i,
		maxRedirects: 5,
	},
});
