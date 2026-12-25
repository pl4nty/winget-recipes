export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'geany',
		repo: 'geany',
		method: 'api-latest',
		assetRegex: /^geany-[\d.]+_setup\.exe$/i,
	},
});
