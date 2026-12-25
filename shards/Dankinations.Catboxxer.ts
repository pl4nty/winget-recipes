export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dankinations',
		repo: 'Catboxxer',
	},
	urls: ['https://github.com/Dankinations/Catboxxer/releases/download/{github.rawTag}/main.exe'],
});
