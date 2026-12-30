export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.asoftis.eu/en/workmap/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.asoftis.cz/download/AsoftisWorkMapSetup-{version}.exe'],
});
