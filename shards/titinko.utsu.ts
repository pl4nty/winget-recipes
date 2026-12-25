export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'titinko',
		repo: 'utsu',
	},
	urls: ['https://github.com/titinko/utsu/releases/download/{github.rawTag}/Utsu-{version}.msi'],
});
