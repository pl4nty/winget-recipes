export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gamepp.com/download.html',
		regex: /Version:V<\/span>\s*<em>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://dllite.gamepp.com/checkupdate/update/Setup_{version}.exe'],
});
