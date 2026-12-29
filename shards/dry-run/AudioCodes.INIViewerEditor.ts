export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://tools.audiocodes.com/install/iniedit/info.txt',
		regex: /(?:^|\n)VERSION (\d+(?:\.\d+)+)\s/i,
	},
	urls: [
		{
			url: 'https://tools.audiocodes.com/install/iniedit/iniedit-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
