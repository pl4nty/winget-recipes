export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://stygion.eu/updates',
		regex: /:"launcher",version:"s(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://launcher.stygion.eu/api/updates/download?app=launcher&kind=installer&tag=v{version}&target=windows-x86_64',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://stygion.eu/updates',
	},
});
