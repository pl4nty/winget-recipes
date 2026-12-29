export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.securesafe.com/downloads',
		regex: /securesafe-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://app.securesafe.com/app/download/securesafe-{version}.exe'],
});
