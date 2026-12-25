export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://photodiva.net/PhotoDiva.exe'],
	state: {
		source: 'response-header',
		url: 'https://photodiva.net/PhotoDiva.exe',
		header: 'etag',
	},
	replace: true,
});
