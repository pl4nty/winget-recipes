export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.syncbreeze.com/downloads.html',
		regex: /setups\/syncbreezepro_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.syncbreeze.com/setups/syncbreezepro_setup_v{version}.exe'],
});
