export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.reiner-sct.com/de/support/solutions/articles/101000522142',
		regex: /\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dp.reiner-sct.com/downloads/d.php?s=mo&f=morris_V_{version|.|_}.exe'],
});
