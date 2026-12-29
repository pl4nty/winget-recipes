export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://focusveil.awkh.site/',
		regex: /download\/FocusVeil-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://focusveil.awkh.site/download/FocusVeil-Setup-{version}.exe'],
});
