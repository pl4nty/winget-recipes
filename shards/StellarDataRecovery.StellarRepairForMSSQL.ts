export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/sql-recovery.php',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforMSSQL.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
