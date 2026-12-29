export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.imgburn.com/index.php?act=changelog',
		regex: /\s*version:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.imgburn.com/SetupImgBurn_{version}.exe'],
});
