export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://zenithsdr.tech/download/trial'],
		regex: /\/ZenithSDR_Setup_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
});
