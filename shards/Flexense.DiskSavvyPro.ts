export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.disksavvy.com/downloads.html',
		regex: /setups\/disksavvypro_setup_v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.disksavvy.com/setups/disksavvypro_setup_v{version}.exe'],
});
