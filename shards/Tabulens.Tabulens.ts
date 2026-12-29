export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://tabulens.com/download/latest.json',
		path: 'version',
	},
	urls: ['https://tabulens.com/download/Tabulens-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://tabulens.com/changelog',
	},
});
