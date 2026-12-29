export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://www.drivesnapshot.de/download/snapshot64.exe',
		'https://www.drivesnapshot.de/download/snapshot.exe',
		'https://www.drivesnapshot.de/download/snapshotARM64.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://www.drivesnapshot.de/download/snapshot64.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'http://www.drivesnapshot.de/en/news.htm',
	},
});
