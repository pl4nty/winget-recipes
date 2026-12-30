export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://icofx.ro/downloads.html',
		regex: /Version: (\d+(?:\.\d+)+)<br>/i,
	},
	urls: ['https://icofx.ro/files/icofxsetup.exe'],
});
