export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://downloads.wdc.com/wdapp/wd_kitfox.zip',
			overrides: { Architecture: 'x64' },
		},
	],
	state: {
		source: 'response-header',
		url: 'https://downloads.wdc.com/wdapp/wd_kitfox.zip',
		header: 'etag',
	},
});
