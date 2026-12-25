export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.resplendence.com/whysoslow',
		regex: /Latest version: v ?(\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://www.resplendence.com/download/WhySoSlowSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.resplendence.com/whysoslow',
	},
});
