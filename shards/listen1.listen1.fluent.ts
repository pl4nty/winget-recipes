export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'reycn',
		repo: 'listen1-desktop-fluent',
		method: 'api-latest',
		assetRegex: /^listen1_[\d.]+_win_x64\.exe$/,
	},
});
