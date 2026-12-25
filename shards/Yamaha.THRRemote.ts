export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://europe.yamaha.com/en/support/updates/thr-remote-win.html',
		regex:
			/data-downloadid="(?<id>\d+)"[\s\S]{0,2000}?THR_Remote_(?<version>\d+(?:\.\d+)+)_Win\.zip/i,
	},
	urls: ['https://europe.yamaha.com/en/download/files/{captures.id}/'],
});
