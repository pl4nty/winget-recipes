export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'markmckinnon',
		repo: 'lLeapp',
		tagRegex: /^V/,
	},
	urls: ['https://github.com/markmckinnon/lLeapp/releases/download/{github.rawTag}/lleappGUI.exe'],
});
