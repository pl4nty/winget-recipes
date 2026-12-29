export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'founden-bot',
		repo: 'yap-releases',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
