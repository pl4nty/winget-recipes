export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tsumind-org',
		repo: 'tsuswico',
		method: 'api-latest',
		assetRegex: /setup.*\.exe$/i,
	},
});
