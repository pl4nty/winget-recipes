export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cc-download.wondershare.cc/cbs_down/edrawmind_cn_full5375.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
