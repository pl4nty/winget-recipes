export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/repair-excel-file.php',
		regex: /<strong>Version:<\/strong><\/td>\s*<td>(\d+(?:\.\d+)+)<\/td>/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforExcel.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
