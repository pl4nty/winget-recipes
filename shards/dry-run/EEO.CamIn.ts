export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.eeo.cn/sysshare/custom/download_conf.json',
		regex: /client\/camin_win_install_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://download.eeo.cn/client/camin_win_install_{version}.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
