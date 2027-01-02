export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cagelab',
		repo: 'cogmoteGO',
		method: 'api-latest',
		assetRegex: /^cogmoteGO-windows-amd64-v[\d.]+\.zip$/,
	},
});
