export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://accoriapi.xiaoheihe.cn/proxy/pc_has_new_version/?os_type=pc_proxy',
		regex:
			/"url":"(?<link>https:[^"]*?acc_installer_(?<version>\d+\.\d+\.\d+)\.\d+_xiaoheihe\.exe)"/,
	},
	urls: [{ url: '{captures.link}', overrides: { Architecture: 'x64' } }],
});
