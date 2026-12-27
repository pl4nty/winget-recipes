export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crosswire',
		repo: 'xiphos',
		method: 'api-latest',
	},
});
