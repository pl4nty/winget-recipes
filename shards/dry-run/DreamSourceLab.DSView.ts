export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dreamsourcelab.com/download/',
		regex: /DSView_v([\d.]+)_x64_setup\.exe/i,
	},
	urls: [
		'https://www.dreamsourcelab.com/software/DSView_v{version}_x64_setup.exe',
		'https://dreamsourcelab.cn/software/DSView_v{version}_x64_setup.exe',
	],
});
