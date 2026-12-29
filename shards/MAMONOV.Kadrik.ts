export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evgeniymamonov1988z-creator',
		repo: 'kadrik',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
