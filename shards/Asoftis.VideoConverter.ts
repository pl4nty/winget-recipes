export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.asoftis.eu/en/video-converter/',
		regex: /"softwareVersion":"(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.asoftis.cz/download/AsoftisVideoConverterSetup-{version}.exe'],
});
