export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tapatch.com/tools/clickmeter/',
		regex: /"softwareVersion":\s*"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://tapatch.com/downloads/ClickMeter-Setup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tapatch.com/tools/clickmeter/',
	},
});
