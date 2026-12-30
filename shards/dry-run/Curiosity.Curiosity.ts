export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'curiosity-ai',
		repo: 'curiosity-app-win',
		method: 'api-latest',
		assetRegex: /^Curiosity-Setup-[\d.]+\.exe$/,
	},
});
