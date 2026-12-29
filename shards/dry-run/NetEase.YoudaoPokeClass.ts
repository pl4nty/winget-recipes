export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://xblive.youdao.com/api/v1/getConfig',
		regex: /"packageName":"YoudaoPokeClass-(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://codown.youdao.com/ke/pokeClass/{version}.0/YoudaoPokeClass-{version}.exe'],
});
