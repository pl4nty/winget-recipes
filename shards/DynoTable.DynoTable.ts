export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dynotable.com/api/version',
		path: 'version',
	},
	urls: ['https://dynotable.com/api/download/win/{version}/DynoTable-{version}.Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://dynotable.com/changelog',
	},
});
