export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'variar',
		repo: 'klogg',
		method: 'api-latest',
		assetRegex: /^klogg-[\d.]+-Win-x(?:64|86)-Qt5-setup\.exe$/i,
	},
});
