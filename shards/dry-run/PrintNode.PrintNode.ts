export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.printnode.com/en/download',
		regex: /PrintNode-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://dl.printnode.com/client/printnode/{version}/PrintNode-{version}.exe'],
});
