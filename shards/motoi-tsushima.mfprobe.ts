export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'motoi-tsushima',
		repo: 'mfsr',
		method: 'api-latest',
		assetRegex: /^mfprobe-win-x64-v[\d.]+\.zip$/i,
	},
});
