export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hhdsoftware.com/hex-editor/history',
		regex: />\s*<span>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://hhdsoftware.com/download/hex-editor-neo.exe',
		'https://hhdsoftware.com/download/hex-editor-neo-arm64.exe',
	],
});
