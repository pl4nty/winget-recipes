export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.quark.com/support/installers',
		regex: /\s*Converter\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://files.quark.com/Protected/qxp/qxpdc{version|.|}_win.zip'],
});
