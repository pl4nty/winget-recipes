export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/simple-photo-editor/',
		regex: /Version<\/div><b>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/PhotoEditor-Setup.exe'],
});
