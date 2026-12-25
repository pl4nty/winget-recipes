export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.heaventools.com/download/pexsetup.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.heaventools.com/download/pexsetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.heaventools.com/download/pexsetup.msi',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.heaventools.com/news.htm',
	},
});
