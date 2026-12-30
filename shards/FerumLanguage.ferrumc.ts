export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ferrum-Language',
		repo: 'Ferrum',
		method: 'api-latest',
		assetRegex: /^ferrumc-v[\w.-]+-x86_64-bundled\.zip$/,
	},
});
