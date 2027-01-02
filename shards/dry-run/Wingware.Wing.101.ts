export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wingware.com/downloads/wing-101',
		regex: /wing-101-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://wingware.com/pub/wing-101/{version}/wing-101-{version}.exe'],
});
