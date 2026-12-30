export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.vxsearch.com/downloads.html',
		regex: /setups\/vxsearchpro_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.vxsearch.com/setups/vxsearchpro_setup_v{version}.exe'],
});
