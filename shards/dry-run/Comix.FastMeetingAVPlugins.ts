export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hst.com/pages/download/tools/',
		regex: /FMAVPlugins_winV(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://fs.hst.com/download/FMAVPlugins_winV{version}.exe'],
});
