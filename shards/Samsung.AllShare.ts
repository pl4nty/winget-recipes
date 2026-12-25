export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://downloadcenter.samsung.com/content/SW/201204/20120402145339253/AllShare_2.1.0.12031_10.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloadcenter.samsung.com/content/SW/201204/20120402145339253/AllShare_2.1.0.12031_10.exe',
		header: 'etag',
	},
	replace: true,
});
