export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gamepp.com/en/download.html',
		regex: /:\s*<em>V\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl-update.gamepp.com/global/update/Setup_{version}.exe'],
});
