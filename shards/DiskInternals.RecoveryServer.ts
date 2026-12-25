export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskinternals.com/recovery-server/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://eu.diskinternals.com/download/DiskInternals_Server.exe'],
});
