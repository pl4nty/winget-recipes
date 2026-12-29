export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://neyino.com/agent',
		regex: /">当前版本\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://neyino.com/dl/desktop/neyino-desktop-win-x64.exe',
		'https://neyino.com/dl/desktop/neyino-desktop-win-arm64.exe',
	],
	replace: true,
});
