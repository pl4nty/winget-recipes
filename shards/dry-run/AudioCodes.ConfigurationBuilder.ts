export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://redirect.audiocodes.com/install/configBuilder/info.txt',
		regex: /VERSION\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://tools.audiocodes.com/install/configBuilder/configBuilder-setup.exe'],
});
