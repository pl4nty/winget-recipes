export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xev777',
		repo: 'PDFRapid',
	},
	urls: [
		'https://github.com/xev777/PDFRapid/releases/download/v{version}/PDFRapid-{version}-setup.exe',
	],
});
