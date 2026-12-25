export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/mysql-repair.php',
		regex: /"softwareVersion": "(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforMySQL.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
