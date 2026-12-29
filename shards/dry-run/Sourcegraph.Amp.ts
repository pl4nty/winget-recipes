export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://static.ampcode.com/cli/cli-version.txt',
		regex: /(\S+)/i,
	},
	urls: ['https://static.ampcode.com/cli/{version}/amp-windows-x64-baseline.exe'],
});
