export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.atlantiswordprocessor.com/en/downloads.htm',
		regex: /atlantis_word_processor_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.atlantiswordprocessor.com/download/atlantis_word_processor_{version}.exe'],
});
