export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://mblockapp.oss-cn-hongkong.aliyuncs.com/laserbox/laserbox-basic_win.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://mblockapp.oss-cn-hongkong.aliyuncs.com/laserbox/laserbox-basic_win.exe',
		header: 'etag',
	},
	replace: true,
});
