export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://uk.yamaha.com/en/support/updates/yem_win.html',
		regex: /id="d(?<id>\d+)">Yamaha Expansion Manager V(?<version>\d+(?:\.\d+)+) for Windows/i,
	},
	urls: ['https://data.yamaha.com/en/download/files/{captures.id}/'],
});
