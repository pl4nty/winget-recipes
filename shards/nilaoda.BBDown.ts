export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nilaoda',
		repo: 'BBDown',
		method: 'api-latest',
		assetRegex: /^BBDown_[0-9.]+_[0-9]+_win-(?:x64|arm64)\.zip$/i,
	},
});
