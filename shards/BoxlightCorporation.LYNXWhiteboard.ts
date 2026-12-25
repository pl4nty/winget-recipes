export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.lynxcloud.app/lynx-whiteboard/releases/win64/lynx-whiteboard.msi'],
	state: {
		source: 'response-header',
		url: 'https://downloads.lynxcloud.app/lynx-whiteboard/releases/win64/lynx-whiteboard.msi',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.lynxcloud.app/change-logs/lynx-whiteboard/releases/win64',
	},
});
