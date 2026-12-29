export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://netsecwall.com',
		regex: /NetSecWall-(\d+(?:\.\d+)+)-Setup\.exe/i,
	},
	urls: ['https://netsecwall.com/api/v1/download/NetSecWall-{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://netsecwall.com/changelog#v{version}',
	},
});
