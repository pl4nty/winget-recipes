export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.resplendence.com/download/undeluxehome.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.resplendence.com/download/undeluxehome.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.resplendence.com/undeluxe',
	},
	replace: true,
});
