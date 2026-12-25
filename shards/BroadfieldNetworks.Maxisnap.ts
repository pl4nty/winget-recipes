export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://maxisnap.com/',
		regex: /"softwareVersion":"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://maxisnap.com/download/Maxisnap-v{version}-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://maxisnap.com/releases/',
	},
});
