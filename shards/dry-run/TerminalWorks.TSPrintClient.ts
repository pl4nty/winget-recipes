export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.terminalworks.com/remote-desktop-printing/downloads',
		regex: /\s*Server\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.terminalworks.com/downloads/tsprint/TSPrint_client.exe',
		'https://www.terminalworks.com/downloads/tsprint/msi/TSPrintMSI.msi',
	],
});
