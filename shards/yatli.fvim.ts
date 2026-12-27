export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yatli',
		repo: 'fvim',
		tagRegex: /\+.*$/,
		method: 'api-list',
		assetRegex: /^fvim-win-(?:x64|arm64)-.*\.zip$/i,
	},
});
