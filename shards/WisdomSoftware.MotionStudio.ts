export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.wisdom-soft.com/downloads/setupmotionstudio.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.wisdom-soft.com/downloads/setupmotionstudio.exe',
		header: 'last-modified',
	},
	replace: true,
});
