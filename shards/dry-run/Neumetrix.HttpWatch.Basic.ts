export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.httpwatch.com/download/versionhistory/',
		regex: /\s*<span\s*id="v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.httpwatch.com/httpwatch.exe'],
});
