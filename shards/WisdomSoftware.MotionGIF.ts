export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.wisdom-soft.com/downloads/setupmotiongif.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.wisdom-soft.com/downloads/setupmotiongif.exe',
		header: 'last-modified',
	},
});
