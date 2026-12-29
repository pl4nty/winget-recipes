export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mark9712Seto',
		repo: 'IrisNotch',
		method: 'api-list',
		kind: 'all',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
