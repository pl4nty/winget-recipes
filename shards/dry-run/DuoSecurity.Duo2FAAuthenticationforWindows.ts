export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://duo.com/docs/checksums',
		regex: /duo-win-login-(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://dl.duosecurity.com/duo-win-login-{version}.exe'],
});
