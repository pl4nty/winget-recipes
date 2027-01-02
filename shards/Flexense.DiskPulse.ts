export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskpulse.com/downloads.html',
		regex: /setups\/diskpulse_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.diskpulse.com/setups/diskpulse_setup_v{version}.exe'],
});
