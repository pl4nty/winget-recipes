export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://mattercontrol.appspot.com/downloads/mattercontrol-windows/release?ref=5NEP8W',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://mattercontrol.appspot.com/downloads/mattercontrol-windows/release?ref=5NEP8W',
		header: 'content-length',
	},
	replace: true,
});
