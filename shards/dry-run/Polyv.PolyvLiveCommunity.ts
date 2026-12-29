export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://soft.polyv.net/soft/PolyvCommunitySetup.exe'],
});
