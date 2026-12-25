export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jakobhellermann',
		repo: 'Atlas',
	},
	urls: ['https://github.com/jakobhellermann/Atlas/releases/download/v{version}/Atlas.msi'],
});
