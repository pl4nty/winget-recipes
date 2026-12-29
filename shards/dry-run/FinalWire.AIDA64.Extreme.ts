export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.aida64.com/news',
		regex: /\s*AIDA\d+\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.aida64.com/aida64extreme{version|.|}.exe',
		'https://download.aida64.com/aida64extreme{version|.|}.zip',
	],
});
