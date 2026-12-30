export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.disksorter.com/downloads.html',
		regex: /setups\/disksorterult_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.disksorter.com/setups/disksorterult_setup_v{version}.exe'],
});
