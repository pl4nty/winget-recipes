export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cpys',
		repo: 'codex-quota-overlay',
		method: 'api-latest',
		assetRegex: /setup.*\.exe$/i,
	},
});
