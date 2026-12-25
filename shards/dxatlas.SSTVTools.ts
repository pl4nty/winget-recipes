export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://dxatlas.com/SstvTools/Files/SstvTools.zip',
			nestedInstallerMatches: ['Setup.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://dxatlas.com/SstvTools/Files/SstvTools.zip',
		header: 'last-modified',
	},
	replace: true,
});
