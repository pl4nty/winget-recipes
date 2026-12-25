export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.nchsoftware.com/classic/versions.html',
		regex: /<h2>Version (\d+(?:\.\d+)+)<\/h2>\s*Windows Release/i,
	},
	urls: [
		{
			url: 'https://www.nchsoftware.com/classic/cftpsetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	replace: true,
});
