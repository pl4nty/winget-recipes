export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://netlimiter.com/',
		regex: /netlimiter-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.netlimiter.com/nl/{version}/netlimiter-{version}.exe'],
});
