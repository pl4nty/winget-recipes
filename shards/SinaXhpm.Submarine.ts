export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SinaXhpm',
		repo: 'Submarine',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msi$/i,
	},
});
