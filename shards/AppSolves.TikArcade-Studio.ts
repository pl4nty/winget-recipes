export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://tikarcade.appsolves.dev/api/v1/releases/download/latest'],
	state: {
		source: 'response-header',
		url: 'https://tikarcade.appsolves.dev/api/v1/releases/download/latest',
		header: 'content-disposition',
		method: 'get',
	},
	replace: true,
});
