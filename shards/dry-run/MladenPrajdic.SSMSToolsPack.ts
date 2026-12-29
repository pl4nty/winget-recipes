export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ssmstoolspack.com/Download',
		regex: /\/STP\?v=(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.ssmstoolspack.com/Download/STP?v={version}'],
});
