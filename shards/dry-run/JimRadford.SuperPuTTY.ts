export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jimradford',
		repo: 'superputty',
	},
	urls: [
		'https://github.com/jimradford/superputty/releases/download/{version}/SuperPuttySetup-{version}.msi',
	],
});
