export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://piftoworks.com/en/capture-core/download/',
		regex: /Capture Core_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: ['https://piftoworks.com/downloads/capture-core/Capture%20Core_{version}_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://piftoworks.com/en/capture-core/releases/',
	},
});
