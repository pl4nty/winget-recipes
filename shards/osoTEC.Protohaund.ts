export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://osotec.com/protohaund/',
		regex: /\/protohaund\/releases\/(?<version>\d+(?:\.\d+)+)\/Protohaund\.Setup\.exe/i,
	},
	urls: ['https://osotec.com/protohaund/releases/{version}/Protohaund.Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://osotec.com/protohaund/releases/{version}',
	},
});
