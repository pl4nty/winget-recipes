export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.chemaxon.com/latest/marvin_history-of-changes.html',
		regex: /: Marvin Desktop Suite (?<version>\d+\.\d+\.\d+)</i,
	},
	urls: ['https://dl.chemaxon.com/marvin/{version}/marvin_windows-x64_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.chemaxon.com/latest/marvin_history-of-changes.html',
	},
});
