export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.resplendence.com/registrar',
		regex: /Latest version: v ?(\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://www.resplendence.com/download/RegistrarHomeV9.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.resplendence.com/registrar',
	},
});
