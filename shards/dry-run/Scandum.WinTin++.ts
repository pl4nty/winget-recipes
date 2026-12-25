export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scandum',
		repo: 'tintin',
	},
	urls: ['https://github.com/scandum/tintin/releases/download/{version}/wintin-{version}.msi'],
});
