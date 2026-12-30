export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.atlantiswordprocessor.com/en/lite.htm',
		regex: /atlantis_word_processor_lite_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: [
		'https://www.atlantiswordprocessor.com/download/atlantis_word_processor_lite_{version}.exe',
	],
});
