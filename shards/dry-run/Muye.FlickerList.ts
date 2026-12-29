export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nartick.com/',
		regex: /\s*download\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://static.flicker.cool/flicker/download/stable/{version}_aiyiabei/win32/NarTick_Setup_{version}.exe',
	],
});
