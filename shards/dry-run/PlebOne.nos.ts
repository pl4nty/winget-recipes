export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '11bDev',
		repo: 'nos',
		method: 'api-latest',
		assetRegex: /^(?:nos-[\w.-]+-amd64\.exe|nos-[\w.-]+-arm64\.exe)$/,
	},
});
