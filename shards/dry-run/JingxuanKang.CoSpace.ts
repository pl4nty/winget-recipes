export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JingxuanKang',
		repo: 'cospace',
		method: 'api-latest',
		assetRegex: /^(?:cospace_windows_amd64\.zip|cospace_windows_arm64\.zip)$/,
	},
});
