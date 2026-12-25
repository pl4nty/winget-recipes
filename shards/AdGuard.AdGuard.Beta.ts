export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://static.adtidy.org/windows/beta/setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://static.adtidy.org/windows/beta/setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/AdguardTeam/AdguardForWindows/releases',
	},
	replace: true,
});
