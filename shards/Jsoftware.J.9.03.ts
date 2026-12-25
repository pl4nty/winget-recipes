export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jsoftware.com/download/j903/install/',
		regex: /href="j(?<major>\d)(?<minor>\d\d)_win64\.exe"/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: [
		'https://www.jsoftware.com/download/j903/install/j{captures.major}{captures.minor}_win64.exe',
		'https://www.jsoftware.com/download/j903/install/j{captures.major}{captures.minor}_win64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://code.jsoftware.com/wiki/System/ReleaseNotes/J903',
	},
});
