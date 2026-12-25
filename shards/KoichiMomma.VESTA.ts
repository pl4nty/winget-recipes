export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jp-minerals.org/vesta/en/download.html',
		regex: /archives\/(\d+(?:\.\d+)+)\/VESTA-win64\.zip/i,
	},
	urls: ['https://www.jp-minerals.org/vesta/archives/{version}/VESTA-win64.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jp-minerals.org/vesta/en/',
	},
});
