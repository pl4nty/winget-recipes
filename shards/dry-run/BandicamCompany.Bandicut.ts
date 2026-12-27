export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bandicam.com/bandicut-video-cutter/download/',
		regex: /Bandicut\s+\d{4}\s+\(v(\d+(?:\.\d+)+)\)/i,
	},
	urls: ['https://dl.bandicam.com/bandicut/old/bandicut-setup-{version}.exe'],
});
