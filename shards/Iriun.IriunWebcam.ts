export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://iriun.com/',
		regex: /href="IriunWebcam-(?<version>\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://iriun.com/IriunWebcam-{version}.exe'],
});
