export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bambulab',
		repo: 'BambuStudio',
		method: 'api-latest',
	},
});
