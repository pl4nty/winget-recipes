export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://code.kimi.com/kimi-code/latest',
		regex: /(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://code.kimi.com/kimi-code/binaries/{version}/kimi-code-win32-x64.exe',
		'https://code.kimi.com/kimi-code/binaries/{version}/kimi-code-win32-arm64.exe',
	],
});
