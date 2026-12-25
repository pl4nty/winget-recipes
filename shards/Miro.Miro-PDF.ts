export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vincent-uden',
		repo: 'miro',
	},
	urls: ['https://github.com/vincent-uden/miro/releases/download/v{version}/miro-pdf.exe'],
});
