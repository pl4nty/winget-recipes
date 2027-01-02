export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DaveEuson',
		repo: 'RigMatch',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
