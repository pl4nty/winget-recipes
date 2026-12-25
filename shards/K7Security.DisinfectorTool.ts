export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://apps1.k7computing.com/Tools/dl/free-tools/K7Disinfector.zip',
			nestedInstallerMatches: ['K7DisinfectorGUI.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://apps1.k7computing.com/Tools/dl/free-tools/K7Disinfector.zip',
		header: 'etag',
	},
	replace: true,
});
