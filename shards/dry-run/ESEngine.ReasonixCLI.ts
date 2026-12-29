export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'esengine',
		repo: 'DeepSeek-Reasonix',
		method: 'api-sort',
		perPage: 100,
		tagRegex: /^v?(?=\d)/,
		assetRegex: /^(?:reasonix-windows-amd64\.zip|reasonix-windows-arm64\.zip)$/i,
	},
});
