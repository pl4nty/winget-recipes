export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sealedprint.com/download',
		regex: /(\d+\.\d+\.\d+-rc\.\d+)\/sealedprint-relay-\d+\.\d+\.\d+-rc\.\d+-win32-x64\.exe/i,
	},
	urls: [
		'https://www.sealedprint.com/downloads/relay/{version}/sealedprint-relay-{version}-win32-x64.exe',
	],
});
