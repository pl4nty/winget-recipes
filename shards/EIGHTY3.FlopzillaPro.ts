export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://londongto.s3-accelerate.amazonaws.com/FlopzillaPro217.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://londongto.s3-accelerate.amazonaws.com/FlopzillaPro217.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.flopzilla.com/download/',
	},
	replace: true,
});
