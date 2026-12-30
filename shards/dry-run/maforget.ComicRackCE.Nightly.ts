export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://github.com/maforget/ComicRackCE/releases/download/nightly/ComicRackCESetup_nightly.exe',
	],
});
