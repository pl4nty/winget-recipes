export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/old-photo-restoration-software/',
		regex: /Version<\/div><b>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/SORetoucher.exe'],
});
