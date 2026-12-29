export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/access-database-repair.php',
		regex: /<strong>Version:<\/strong><\/td>\s*<td>(\d+(?:\.\d+)+)<\/td>/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforAccess.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
