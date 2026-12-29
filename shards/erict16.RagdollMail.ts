export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erict16',
		repo: 'ragdoll-mail',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
