export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pixpin.cn/',
		regex: /PixPin_win_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://download.pixpinapp.com/PixPin_win_{version}.exe',
		'https://down.pixpin.cn/PixPin_win_{version}.exe',
	],
});
