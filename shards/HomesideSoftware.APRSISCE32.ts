export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://aprsisce.wikidot.com/downloads',
		regex: /<p>(\d{4}\/\d{2}\/\d{2}) Current Release/i,
	},
	version: '{version|/|-}',
	urls: ['https://aprsisce.wikidot.com/local--files/downloads/APRSIS32.zip'],
	replace: true,
});
