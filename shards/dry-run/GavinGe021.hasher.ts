export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GavinGe021',
		repo: 'hasher',
		method: 'api-latest',
		assetRegex: /^hasher-[\w.-]+exe$/,
	},
});
