export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.wisdom-soft.com/downloads/setupscreenhunter.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.wisdom-soft.com/downloads/setupscreenhunter.exe',
		header: 'last-modified',
	},
	replace: true,
});
