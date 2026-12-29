export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.advancedrenamer.com/download',
		regex: /advanced_renamer_setup_(\d+(?:_\d+)+)\.exe/i,
	},
	urls: ['https://www.advancedrenamer.com/down/win/advanced_renamer_setup_{version}.exe'],
});
