export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stellarinfo.com/data-erasure/file-eraser.php',
		regex: /<strong>Version:<\/strong><\/td>\s*<td>(\d+(?:\.\d+)+)<\/td>/i,
	},
	urls: [
		{
			url: 'https://cloud.stellarinfo.com/StellarFileEraser.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
