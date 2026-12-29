export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.com-box.fr/en/ctrl-deck/',
		regex: /CtrlDeck_Setup_x64_V(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloads.com-box.fr/CtrlDeck_Setup_x64_V{version}.exe'],
});
