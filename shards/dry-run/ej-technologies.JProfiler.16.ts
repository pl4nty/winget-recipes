export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ej-technologies.com/',
		regex: /:\d+px"><\/i>\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.ej-technologies.com/jprofiler/jprofiler_windows-x64_{version|.|_}.exe'],
});
