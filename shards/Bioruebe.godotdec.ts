export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bioruebe',
		repo: 'godotdec',
	},
	urls: ['https://github.com/Bioruebe/godotdec/releases/download/{github.rawTag}/godotdec.zip'],
});
