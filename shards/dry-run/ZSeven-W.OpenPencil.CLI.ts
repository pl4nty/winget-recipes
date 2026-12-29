export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZSeven-W',
		repo: 'op-studio',
		method: 'api-sort',
		kind: 'all',
		assetRegex: /^op-cli-windows-(x86_64|aarch64)\.zip$/i,
	},
});
