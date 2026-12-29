export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bandisoft.com/bandizip/history/',
		regex: /class="cell1">v(\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://bandisoft.app/bandizip/BANDIZIP-SETUP-STD-X64.EXE',
		{
			url: 'https://bandisoft.app/bandizip/BANDIZIP-SETUP-STD-A64.EXE',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bandisoft.com/bandizip/history/',
	},
});
