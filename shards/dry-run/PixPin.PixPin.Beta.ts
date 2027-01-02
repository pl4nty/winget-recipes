export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pixpin.com/docs/',
		regex: /-changelog\/v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.pixpinapp.com/PixPin_win_{version}.exe',
		'https://down.pixpin.cn/PixPin_win_{version}.exe',
	],
});
