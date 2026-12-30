export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rgcsekaraa',
		repo: 'niko-cli',
		method: 'api-latest',
		assetRegex: /^(?:niko-windows-amd64\.exe|niko-windows-arm64\.exe)$/,
	},
});
