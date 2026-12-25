export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.resplendence.com/whocrashed_whatsnew.htm',
		regex: /changes have been made to WhoCrashed (?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://www.resplendence.com/download/whocrashedSetup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.resplendence.com/whocrashed_whatsnew.htm',
	},
	replace: true,
});
