export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nchsoftware.com/videopad/versions.html',
		regex: /<h2>Version (\d+(?:\.\d+)+)<\/h2>\s*Windows Release/i,
	},
	urls: [
		'https://www.nchsoftware.com/videopad/vppsetup.exe',
		{
			url: 'https://www.nchsoftware.com/download/videopadsetup64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	replace: true,
});
