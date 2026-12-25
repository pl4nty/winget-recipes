export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.microsoft.com/download/1/1/1/111c347e-b7de-4510-8e62-a2f046efcc48/SetupDiag.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://download.microsoft.com/download/1/1/1/111c347e-b7de-4510-8e62-a2f046efcc48/SetupDiag.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/windows/deployment/upgrade/setupdiag#release-notes',
	},
});
