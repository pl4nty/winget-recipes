export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'holgerimbery',
		repo: 'PigeonPost',
		method: 'api-latest',
		assetRegex: /^(?:PigeonPost-win-x64-Setup\.exe|PigeonPost-win-arm64-Setup\.exe)$/,
	},
});
