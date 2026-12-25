export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'comexplore-build',
	},
	urls: [
		'https://github.com/PolarGoose/comexplore-build/releases/download/v{version}/comexplore.zip',
	],
});
