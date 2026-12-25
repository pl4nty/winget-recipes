export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bioruebe',
		repo: 'spoondec',
	},
	urls: ['https://github.com/Bioruebe/spoondec/releases/download/{github.rawTag}/spoondec.zip'],
});
