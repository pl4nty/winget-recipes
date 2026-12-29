export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.flipperzero.one/builds/qFlipper/1.3.3/',
		regex: /qFlipperSetup-64bit-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://update.flipperzero.one/builds/qFlipper/{version}/qFlipperSetup-64bit-{version}.exe',
	],
});
