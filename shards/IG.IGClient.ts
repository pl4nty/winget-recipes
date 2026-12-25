export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://content.indiegalacdn.com/common/IGClientSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://content.indiegalacdn.com/common/IGClientSetup.exe',
		header: 'etag',
	},
	replace: true,
});
