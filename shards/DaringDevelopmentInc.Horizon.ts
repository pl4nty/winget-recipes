export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.wemod.com/horizon/download'],
	state: {
		source: 'response-header',
		url: 'https://www.wemod.com/horizon/download',
		header: 'last-modified',
	},
	replace: true,
});
