export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'PDFGeek',
	},
	urls: ['https://github.com/techygeekshome/PDFGeek/releases/download/v{version}/PDFGeekSetup.exe'],
});
