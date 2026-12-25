export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.diskpart.com/changelog.html',
		regex: /<dt>Version (\d+(?:\.\d+)+)<\/dt>/i,
	},
	urls: ['https://www.aomeiget.com/download/pa/PAssist_Std.exe'],
});
