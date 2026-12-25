export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.axialis.com/downloads/IconVectors-Pro-32-bit.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://www.axialis.com/downloads/IconVectors-Pro.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.axialis.com/downloads/IconVectors-Pro-32-bit.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://iconvectors.io/help/changelog.html',
	},
});
