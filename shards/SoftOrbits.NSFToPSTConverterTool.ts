export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/nsf-to-pst-converter/',
		regex: /-size:\s*calc\((\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/NsfToPst.exe'],
});
