export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hotalarmclock.com/download/',
		regex:
			/<th>Version (\d+(?:\.\d+)+)<\/th>[\s\S]*?\/files\/(?<dir>\d+)\/HotAlarmClockSetup\.exe/i,
	},
	version: '{version}.0',
	urls: ['https://hotalarmclock.com/files/{captures.dir}/HotAlarmClockSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://hotalarmclock.com/version-history/',
	},
});
