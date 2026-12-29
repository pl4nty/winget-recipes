export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/edb-exchange-server-recovery.htm',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforExchange.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
