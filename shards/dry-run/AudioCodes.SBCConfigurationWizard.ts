export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tools.audiocodes.com/install/sbcwizard/info.txt',
		regex: /(?:^|\n)VERSION (\d+(?:\.\d+)+)\s/i,
	},
	urls: ['https://tools.audiocodes.com/install/sbcwizard/sbcwizard-setup.exe'],
});
