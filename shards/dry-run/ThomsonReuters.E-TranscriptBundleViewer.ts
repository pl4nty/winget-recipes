export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.thomsonreuters.com/en-us/help/legal-products-software-downloads',
		regex: /files\/etranscriptbundleviewer_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: [
		'https://www.thomsonreuters.com/content/dam/helpandsupp/en-us/Topics/reallegal/files/etranscriptbundleviewer_{version}.exe',
	],
});
