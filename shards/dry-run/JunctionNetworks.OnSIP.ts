export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.onsip.com/app/download',
		regex: /;">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://info.onsip.com/hubfs/ONSIP{version|.|}WINDOWS.exe'],
});
