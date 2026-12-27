export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.airexplorer.net/en/download/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.airexplorer.net/downloads/AirExplorer-OnlineInstaller.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.airexplorer.net/en/download/',
	},
	replace: true,
});
