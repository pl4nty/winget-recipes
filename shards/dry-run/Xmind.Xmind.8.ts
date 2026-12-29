export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xmind.net/_api/checkVersion/0?distrib=cathy_win32',
		regex: /"buildId":"R(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.xmind.net/xmind/downloads/xmind-8-update9-windows.exe'],
});
