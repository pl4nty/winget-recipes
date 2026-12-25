export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://momentum-client.com/apps/momentum-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://momentum-client.com/apps/momentum-setup.exe',
		header: 'last-modified',
	},
	replace: true,
});
