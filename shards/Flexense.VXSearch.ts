export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.vxsearch.com/downloads.html',
		regex: /setups\/vxsearch_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.vxsearch.com/setups/vxsearch_setup_v{version}.exe'],
});
