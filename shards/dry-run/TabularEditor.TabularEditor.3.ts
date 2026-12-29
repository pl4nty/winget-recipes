export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.tabulareditor.com/en/references/downloads.html',
		regex: /(\d+(?:\.\d+)+)\/TabularEditor\.\d+(?:\.\d+)+\.x64\.Net10\.msi/i,
	},
	urls: [
		'https://cdn.tabulareditor.com/files/archive/te3/{version}/TabularEditor.{version}.x64.Net10.msi',
		'https://cdn.tabulareditor.com/files/archive/te3/{version}/TabularEditor.{version}.ARM64.Net10.msi',
	],
});
