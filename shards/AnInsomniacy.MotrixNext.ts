export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnInsomniacy',
		repo: 'motrix-next',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
