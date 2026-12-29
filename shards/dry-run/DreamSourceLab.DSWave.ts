export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dreamsourcelab.cn/download/',
		regex: /DSWave_v(\d+(?:\.\d+)+)_x64_setup\.exe/i,
	},
	urls: ['https://dreamsourcelab.cn/software/DSWave_v{version}_x64_setup.exe'],
});
