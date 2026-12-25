export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RetroShare',
		repo: 'RetroShare',
		method: 'api-latest',
		assetRegex: /^RetroShare-.*-Qt-[\d.]+-x(?:86|64)-setup\.exe$/i,
	},
});
