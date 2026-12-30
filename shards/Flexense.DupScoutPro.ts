export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dupscout.com/downloads.html',
		regex: /setups\/dupscoutpro_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.dupscout.com/setups/dupscoutpro_setup_v{version}.exe'],
});
