export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/outlook-pst-password-recovery/',
		regex: /-size:\s*calc\((\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/OutlookPassRecovery.exe'],
});
