export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kalkman-code',
		repo: 'beamer',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
