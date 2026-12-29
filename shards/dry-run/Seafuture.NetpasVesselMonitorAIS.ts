export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.netpas.net/support/quickHelpView/nvm',
		regex: /%"\s*version="(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://file.netpas.net/ftp/NetpasVesselMonitorAIS.exe'],
});
