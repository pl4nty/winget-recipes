export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dxatlas.com/CwSkimmer/',
		regex: /CW Skimmer (\d+(?:\.\d+)+)<\/font>/i,
	},
	urls: [
		{
			url: 'https://www.dxatlas.com/CwSkimmer/Files/CwSkimmer.zip',
			nestedInstallerMatches: ['Setup.exe'],
		},
	],
});
