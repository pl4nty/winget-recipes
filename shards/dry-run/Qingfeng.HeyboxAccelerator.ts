export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://accoriapi.xiaoheihe.cn/proxy/pc_has_new_version/?os_type=pc_proxy',
		path: 'result.new_version',
	},
	urls: [
		{
			url: 'https://macc.max-c.com/proxy/acc_installer_{version}.187_xiaoheihe.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
