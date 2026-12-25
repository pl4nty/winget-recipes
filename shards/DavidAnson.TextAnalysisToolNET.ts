export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://github.com/TextAnalysisTool/Releases/raw/refs/heads/master/TextAnalysisTool.NET.zip',
			nestedInstallerMatches: ['Latest Without Plug-in Support/TextAnalysisTool.NET.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/TextAnalysisTool/Releases/raw/refs/heads/master/TextAnalysisTool.NET.zip',
		header: 'etag',
	},
	replace: true,
});
