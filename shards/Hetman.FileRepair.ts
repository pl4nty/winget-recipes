export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hetmanrecovery.com/file-repair-software',
		regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://hetmanrecovery.com/download/hetman_file_repair.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://hetmanrecovery.com/hetman_file_repair_version_history.htm',
	},
	replace: true,
});
