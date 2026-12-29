export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://securesafe.com/',
		regex: /SecureSafe-Files-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://app.securesafe.com/app/download/SecureSafe-Files-{version}.exe'],
});
