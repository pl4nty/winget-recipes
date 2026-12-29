export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.arixcel.com/download/ArixcelExplorerLog.xml',
		regex: /Arixcel_Explorer_v(\d+(?:[._]\d+)+)\.msi/i,
	},
	urls: ['https://www.arixcel.com/download/Arixcel_Explorer_v{version}.msi'],
});
