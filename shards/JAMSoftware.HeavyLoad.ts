export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jam-software.com/heavyload/changes.shtml',
		regex: /aria-label="Version (?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://downloads.jam-software.de/heavyload/HeavyLoad-x64-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jam-software.com/heavyload/changes.shtml',
	},
});
