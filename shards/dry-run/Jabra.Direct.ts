export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jabra.com/support/release-notes/release-note-jabra-direct',
		regex: /-version">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://jabraxpressonlineprod.blob.core.windows.net/jdo/JabraDirectSetup.exe'],
});
