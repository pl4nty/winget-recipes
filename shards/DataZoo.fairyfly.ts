export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DataZooDE',
		repo: 'fairyfly',
	},
	urls: [
		'https://github.com/DataZooDE/fairyfly/releases/download/v{version}/fairyfly.msi',
	],
});
