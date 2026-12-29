export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://puro.dev/',
		regex: /\.dev\/builds\/(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://puro.dev/builds/{version}/windows-x64/puro.exe'],
});
