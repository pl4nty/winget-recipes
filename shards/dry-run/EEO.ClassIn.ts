export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.eeo.cn/sysshare/custom/download_conf.json',
		regex: /classin_win_install_(\d+(?:\.\d+)+)_x64\.exe/i,
	},
	urls: ['https://download.eeo.cn/client/classin_win_install_{version}_x64.exe'],
});
