export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.softmaker.net/down/ofw2021_64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.softmaker.net/down/ofw2021_32.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.softmaker.net/down/ofw2021_64.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.softmaker.com/en/download/servicepacks',
	},
});
