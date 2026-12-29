export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.quark.com/support/installers',
		regex: /\.png"\/><\/a><small>version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://files.quark.com/Protected/srm/1A4F7C3B92DE8F60AC9E47D1B3C5FA02.zip'],
});
