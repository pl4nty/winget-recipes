export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.atnel.pl/download/programy/MkCLIPSE.zip',
			nestedInstallerMatches: ['MkCLIPSE.exe'],
		},
	],
	state: {
		source: 'response-header',
		url: 'https://www.atnel.pl/download/programy/MkCLIPSE.zip',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://atnel.pl/mkclipse.html',
	},
	replace: true,
});
