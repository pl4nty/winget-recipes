export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/powerpoint-password-recovery/',
		regex: /:\s*inherit;\s*line-height:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/PowerPointPassRecovery.exe'],
});
