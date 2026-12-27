export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'frnsys',
		repo: 'half_earth',
		method: 'api-latest',
	},
});
