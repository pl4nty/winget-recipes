export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.winnc.com/releases/',
		regex: /<h4>WinNc (\d+(?:\.\d+)+) - /i,
	},
	urls: [
		{
			url: 'https://www.winnc.com/setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.winnc.com/setup32.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.winnc.com/releases/',
	},
});
