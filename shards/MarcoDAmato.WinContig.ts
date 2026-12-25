export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mdtzone.it/sw/wincontig/en/index.html',
		regex: /Version <b>(?<version>\d+(?:\.\d+)+)<\/b>/i,
	},
	urls: [
		{
			url: 'https://www.mdtzone.it/Files/WContig.zip',
			overrides: {
				Architecture: 'neutral',
			},
			nestedInstallerMatches: ['WinContig.exe'],
		},
		{
			url: 'https://www.mdtzone.it/Files/WContig.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['WinContig32.exe'],
		},
	],
});
