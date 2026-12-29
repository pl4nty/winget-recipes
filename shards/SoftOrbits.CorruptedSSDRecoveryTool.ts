export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/ssd-recovery/',
		regex: /"\s*d="M\d+\.\d+\s*\d+H\d+V(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/ssdrecovery.exe'],
});
