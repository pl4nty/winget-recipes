export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hoptodesk.com/download',
		regex: /Version<\/span> <b>(\d+(?:\.\d+)+)<\/b>/i,
	},
	urls: [
		'https://dl.hoptodesk.com/releases/{version}/HopToDesk64.exe',
		'https://dl.hoptodesk.com/releases/{version}/HopToDesk.exe',
		'https://dl.hoptodesk.com/releases/{version}/hoptodesk-arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.hoptodesk.com/changelog',
	},
});
