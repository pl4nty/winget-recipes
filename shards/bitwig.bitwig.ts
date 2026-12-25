export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bitwig.com/download',
		regex: /https:\/\/www\.bitwig\.com\/dl\/Bitwig%20Studio\/(\d+(?:\.\d+)+)\/installer_windows\//i,
	},
	urls: [
		{
			url: 'https://www.bitwig.com/dl/Bitwig%20Studio/{version}/installer_windows/',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://www.bitwig.com/dl/Bitwig%20Studio/{version}/installer_windowsarm/',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bitwig.com/dl/Bitwig%20Studio/{version}/release_notes/',
	},
});
