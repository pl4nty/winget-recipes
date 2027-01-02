export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskboss.com/downloads.html',
		regex: /setups\/diskbosspro_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.diskboss.com/setups/diskbosspro_setup_v{version}.exe'],
});
