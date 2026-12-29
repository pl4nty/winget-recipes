export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/pst-to-mbox-converter/',
		regex: /-size:\s*\d+px;\s*line-height:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/PstToMbox.exe'],
});
