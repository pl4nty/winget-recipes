export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://ke.youdao.com/download',
		regex: /YoudaoPokeClass-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://codown.youdao.com/ke/pokeClass/{version}.0/YoudaoPokeClass-{version}.exe'],
});
