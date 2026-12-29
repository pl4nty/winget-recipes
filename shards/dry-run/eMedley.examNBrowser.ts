export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://he.emedley.com/gen/public/examn_v2/examn_browser/setup-x64.zip',
		'https://he.emedley.com/gen/public/examn_v2/examn_browser/setup-arm64.zip',
	],
});
