export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DRSchlaubi',
		repo: 'tonbrett',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.msix$/i,
	},
});
