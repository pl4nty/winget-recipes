export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://filetally.com/downloads/',
		regex: /v(\d+(?:\.\d+)+)\/FileTallySetup\.exe/i,
	},
	urls: ['https://filetally.com/downloads/v{version}/FileTallySetup.exe'],
});
