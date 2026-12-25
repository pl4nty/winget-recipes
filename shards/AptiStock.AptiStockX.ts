export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://aptistock.com/download/file/windows'],
		regex: /\/AptiStockX-(\d+(?:\.\d+)+)-Windows-x64-Setup\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://aptistock.com/changelog.html',
	},
});
