export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rffrasca',
		repo: 'PDFKeeper',
	},
	urls: [
		'https://github.com/rffrasca/PDFKeeper/releases/download/v{version}/PDFKeeper-{version}.msi',
	],
});
