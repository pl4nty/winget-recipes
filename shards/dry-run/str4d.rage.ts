export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'str4d',
		repo: 'rage',
		method: 'api-latest',
	},
});
