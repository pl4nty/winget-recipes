export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.iris-instruments.com/Download/FullWaveViewerII/SetupFullWaveViewer2.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.iris-instruments.com/Download/FullWaveViewerII/SetupFullWaveViewer2.exe',
		header: 'etag',
	},
	replace: true,
});
