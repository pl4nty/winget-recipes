export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sdrplay.com/sdrconnect/',
		regex: /\s*version\s*is\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://sdrplay.com/download/sdrconnect-windows-x64/?wpdmdl=834'],
});
