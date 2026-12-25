export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'msaltnet',
		repo: 'T.Viewer',
		tagRegex: /^v?er(?=\d)/,
	},
	urls: [
		'https://github.com/msaltnet/T.Viewer/releases/download/{github.rawTag}/tviewer-setup-{version}.exe',
	],
});
