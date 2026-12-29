export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bandisoft.com/bandiview/history/',
		regex: /class="cell1">v(\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://bandisoft.app/bandiview/BANDIVIEW-SETUP-X64.EXE',
		{
			url: 'https://bandisoft.app/bandiview/BANDIVIEW-SETUP-ALL.EXE',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bandisoft.com/bandiview/history/',
	},
});
