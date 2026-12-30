export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlexGladkov',
		repo: 'harnest',
		method: 'api-latest',
		assetRegex: /^(?:harnest-windows-amd64\.exe|harnest-windows-arm64\.exe)$/,
	},
});
