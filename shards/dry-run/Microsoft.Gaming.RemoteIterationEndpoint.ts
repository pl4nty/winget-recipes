export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'GDK',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^RIT-\d+-v/,
		assetRegex: /^Microsoft\.Gaming\.RemoteIterationEndpoint-.*\.zip$/i,
		perPage: 100,
	},
});
