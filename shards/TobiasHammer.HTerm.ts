export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.der-hammer.info/hterm/',
		regex: />Stable (\d+(?:\.\d+)+)</i,
	},
	urls: [
		{
			url: 'https://www.der-hammer.info/terminal/hterm-windows.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.der-hammer.info/terminal/CHANGELOG.txt',
	},
});
