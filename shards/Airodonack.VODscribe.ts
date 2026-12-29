export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vodscribe.com/releases',
		regex: /(\d+(?:\.\d+)+)\/VODscribe-\d+(?:\.\d+)+-windows-x64-setup\.exe/i,
	},
	urls: ['https://dl.vodscribe.com/releases/{version}/VODscribe-{version}-windows-x64-setup.exe'],
});
