export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.terminalworks.com/remote-desktop-printing/downloads',
		regex: /(\d+(?:\.\d+)+)\/TSPrint_server\.exe/i,
	},
	urls: ['https://www.terminalworks.com/downloads/tsprint/{version}/TSPrint_server.exe'],
});
