export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/exchange-migration.php',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarMigratorforExchange.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
