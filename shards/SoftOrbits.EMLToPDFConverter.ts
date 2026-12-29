export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/old-photo-restoration-software/',
		regex: /\.\d+-\.\d+Zm-\.\d+,\d+\.\d+a\d+\.\d+,\d+\.\d+,\d+,\d+,\d+,(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/EmlToPdf.exe'],
});
