export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maurizuki',
		repo: 'O2',
		method: 'api-latest',
		assetRegex: /^O2-[\d.]+-setup\.exe$/i,
	},
});
