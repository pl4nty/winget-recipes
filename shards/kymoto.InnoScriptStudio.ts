export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.kymoto.org/downloads/ISStudio_Latest.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.kymoto.org/downloads/ISStudio_Latest.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.kymoto.org/#release-history',
	},
	replace: true,
});
