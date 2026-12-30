export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wzy-777',
		repo: 'Mivara',
		method: 'api-latest',
		assetRegex: /^Mivara-Setup-[\d.]+\.exe$/,
	},
});
