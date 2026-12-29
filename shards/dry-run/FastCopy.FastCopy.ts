export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://fastcopy.jp/fastcopy-update2.dat',
		regex: /\/archive\/FastCopy(\d+(?:\.\d+)+)_installer\.exe/i,
	},
	urls: ['https://fastcopy.jp/archive/FastCopy{version}_installer.exe'],
});
