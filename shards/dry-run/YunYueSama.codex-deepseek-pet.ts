export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YunYueSama',
		repo: 'codex-deepseek-pet',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
