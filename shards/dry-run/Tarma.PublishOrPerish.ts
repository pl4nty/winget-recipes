export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://harzing.com/download/pop8.txt',
		regex: /playVersion=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://harzing.com/download/PoP8Setup.exe'],
});
