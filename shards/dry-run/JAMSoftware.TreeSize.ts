export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jam-software.com/treesize/changes.shtml',
		regex: /collapsed-item__ttl">Version (?<version>\d+(?:\.\d+)+)</i,
	},
	urls: ['https://downloads.jam-software.de/treesize/TreeSize-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jam-software.com/treesize/changes.shtml',
	},
});
