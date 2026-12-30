export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xlollx',
		repo: 'Trackhop',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^server-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
