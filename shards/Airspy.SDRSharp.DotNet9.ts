export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://airspy.com/downloads/sdrsharp-x86.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://airspy.com/downloads/sdrsharp-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://airspy.com/downloads/sdrsharp-x64.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://airspy.com/downloads/changelog.txt',
	},
	replace: true,
});
