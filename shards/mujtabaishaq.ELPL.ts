export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'mujtabaishaq5',
		repo: 'homebrew-elpl',
		method: 'api-latest',
		assetRegex: /^elpl-winx64\.zip$/i,
	},
});
