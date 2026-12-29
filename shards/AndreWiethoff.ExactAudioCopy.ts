export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.exactaudiocopy.de/download/',
		regex: /\/eac-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.exactaudiocopy.de/eac-{version}.exe'],
});
