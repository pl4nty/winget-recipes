export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.angusj.com/resourcehacker/',
		regex: /Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.angusj.com/resourcehacker/reshacker_setup.exe'],
});
