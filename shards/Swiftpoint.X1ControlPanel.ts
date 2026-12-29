export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.swiftpoint.com/portal/en/kb/articles/swiftpoint-x1-control-panel-download',
		regex:
			/Setup%20Swiftpoint%20X1%20Control%20Panel%20(?<version>\d+(?:\.\d+)+)-(?<build>[0-9a-f]+)\.exe/i,
	},
	urls: [
		'https://swiftpointdrivers.blob.core.windows.net/pro/public/windows/Setup%20Swiftpoint%20X1%20Control%20Panel%20{version}-{captures.build}.exe',
	],
	releaseNotes: {
		releaseNotesUrl:
			'https://support.swiftpoint.com/portal/en/kb/articles/swiftpoint-x1-control-panel-changelog',
	},
});
