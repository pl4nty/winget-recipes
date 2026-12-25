export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sideloadly.io/',
		regex: />v(\d+(?:\.\d+)+) &middot; macOS [^<]*Windows/i,
	},
	urls: [
		'https://sideloadly.io/SideloadlySetup32.exe',
		{
			url: 'https://sideloadly.io/SideloadlySetup64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://sideloadly.io/#changelog',
	},
});
