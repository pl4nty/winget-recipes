export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'pdfcraft',
	},
	urls: [
		'https://github.com/storytold/pdfcraft/releases/download/v{version}/pdfcraft-{version}-windows-x64.msi',
		'https://github.com/storytold/pdfcraft/releases/download/v{version}/pdfcraft-{version}-windows-arm64.msi',
	],
});
