export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.stardock.com/products/start10/history',
		regex: /<h2>Start10 v(?<version>\d+)\.(?<minor>\d)(?<patch>\d)<\/h2>/i,
	},
	version: '{version}.{captures.minor}.{captures.patch}.0',
	urls: ['https://cdn.stardock.us/downloads/public/software/start/Start10_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/start10/history',
	},
});
