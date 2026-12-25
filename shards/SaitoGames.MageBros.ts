export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['http://www.saitogames.com/_download/magebros_setup.msi'],
	state: {
		source: 'response-header',
		url: 'http://www.saitogames.com/_download/magebros_setup.msi',
		header: 'last-modified',
	},
	replace: true,
});
