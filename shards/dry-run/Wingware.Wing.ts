export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wingware.com/downloads',
		regex: /(\d+(?:\.\d+)+)\/wing-\d+(?:\.\d+)+\.exe/i,
	},
	urls: ['https://wingware.com/pub/wingpro/{version}/wing-{version}.exe'],
});
