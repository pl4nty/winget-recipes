export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sodirasdr.de/',
		regex: /download\/sodiraSDR_(?<raw>\d+_\d+_\d+)\.zip/i,
	},
	version: '{captures.raw|_|.}',
	urls: [
		{
			url: 'https://www.sodirasdr.de/download/sodiraSDR_{captures.raw}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sodirasdr.de/',
	},
});
