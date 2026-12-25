export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.security-eye-software.com/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.security-eye-software.com/download/se-setup.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.security-eye-software.com/download.php',
	},
});
