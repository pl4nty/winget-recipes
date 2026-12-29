export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://iscribby.com/downloads',
		regex: /iScribby-Setup-v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://api.iscribby.com/release/download/iScribby-Setup-v{version}.exe'],
});
