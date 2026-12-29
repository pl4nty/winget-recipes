export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ronsplace.ca/staticlink/product/file-wrng/download',
		regex: /Rons File Wrangler<br\/><small>(\d+(?:\.\d+)+)<\/small>/i,
	},
	urls: [
		'https://www.ronsplace.ca/contentproduct/file-wrng/setup.exe',
		'https://www.ronsplace.ca/contentproduct/file-wrng/setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ronsplace.ca/staticlink/product/file-wrng/history',
	},
});
