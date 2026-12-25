export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'isubroto',
		repo: 'wum',
	},
	urls: ['https://github.com/isubroto/wum/releases/download/v{version}/wum-{version}.msi'],
});
