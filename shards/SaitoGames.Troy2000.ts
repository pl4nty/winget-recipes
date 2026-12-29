export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['http://www.saitogames.com/_download/troy2000_setup.msi'],
	state: {
		source: 'response-header',
		url: 'http://www.saitogames.com/_download/troy2000_setup.msi',
		header: 'last-modified',
	},
	replace: true,
});
