export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://imazing.com/download',
		regex: /\s*<td><p><b>(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.imazing.com/windows/iMazing/{version}/iMazing_{version}.exe'],
});
