export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/file-repair/quickbooks-recovery/quickbooks-recovery.php',
		regex: /<strong>Version:<\/strong><\/td>\s*<td>(\d+(?:\.\d+)+)<\/td>/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarRepairforQuickBooksSoftware.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
