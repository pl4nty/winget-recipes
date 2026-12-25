export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ssesetup.com/download.html',
		regex: /TextMorph[\d-]+\.exe">[^<]*<\/a>\s*<i>Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.ssesetup.com/downloads/TextMorph{version|.|}.exe'],
});
