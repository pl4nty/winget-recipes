export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.readpapers.cn/downloads/windows/',
		regex: /ReadPaper-(\d+(?:\.\d+)+)-win-ia32\.exe/i,
	},
	urls: ['https://download.readpapers.cn/downloads/windows/ReadPaper-{version}-win-ia32.exe'],
});
