export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aslost',
		repo: 'pixtale',
		method: 'api-latest',
	},
});
