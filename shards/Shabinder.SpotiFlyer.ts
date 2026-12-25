export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shabinder',
		repo: 'SpotiFlyer',
		assetRegex: /^SpotiFlyer-[\w.+-]+\.msi$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
