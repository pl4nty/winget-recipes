export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://update.flipperzero.one/qFlipper/directory.json',
		regex: /\/(\d+(?:\.\d+)+)\/qFlipperSetup-64bit-\1\.exe/i,
	},
	urls: [
		'https://update.flipperzero.one/builds/qFlipper/{version}/qFlipperSetup-64bit-{version}.exe',
	],
});
