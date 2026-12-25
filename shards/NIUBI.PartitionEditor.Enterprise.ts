export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.hdd-tool.com/js/ipp.js',
		regex: /version:\s*"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.hdd-tool.com/download/NPE_enterprise.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.hdd-tool.com/download.html',
	},
});
