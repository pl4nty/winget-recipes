export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://secure.jfolio.org/api/updates/releases',
		path: '0.version',
	},
	urls: ['https://secure.jfolio.org/api/updates/download/{version}/win-x64?src=winget'],
	releaseNotes: {
		releaseNotesUrl: 'https://secure.jfolio.org/download',
	},
});
