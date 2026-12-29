export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://neyino.com/agent',
		regex: /(\d+(?:\.\d+)+)\/neyino-windows-x64\.exe/i,
	},
	urls: ['https://neyino.com/dl/{version}/neyino-windows-x64.exe'],
});
