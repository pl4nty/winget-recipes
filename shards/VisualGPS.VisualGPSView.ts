export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://www.visualgps.net/VisualGPSView/Download/VisualGPSViewInstall.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.visualgps.net/VisualGPSView/Download/VisualGPSViewInstall.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.visualgps.net/#visualgpsview-content',
	},
	replace: true,
});
