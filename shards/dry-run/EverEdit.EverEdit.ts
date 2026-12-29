export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.everedit.net/download',
		regex: /everedit_win32_(\d+)_setup\.exe/i,
	},
	urls: [
		'https://files.everedit.cn/everedit_win32_{version}_setup.exe',
		'https://files.everedit.cn/everedit_win64_{version}_setup.exe',
	],
});
