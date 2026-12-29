export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'momentohq',
		repo: 'momento-cli',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
