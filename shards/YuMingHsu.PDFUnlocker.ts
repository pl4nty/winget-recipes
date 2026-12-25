export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HSU-YU-MING',
		repo: 'PDFUnlocker',
	},
	urls: ['https://github.com/HSU-YU-MING/PDFUnlocker/releases/download/v{version}/PDFUnlocker.exe'],
});
