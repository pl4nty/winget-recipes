export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ilastik.org/download',
		regex: /files\.ilastik\.org\/ilastik-(\d+(?:\.\d+)+(?:\.?post\d+)?)-win64\.exe/i,
	},
	urls: ['https://files.ilastik.org/ilastik-{version}-win64.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ilastik.org/download',
	},
});
