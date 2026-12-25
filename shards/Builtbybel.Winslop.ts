export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'builtbybel',
		repo: 'FluentTweaker',
		method: 'api-sort',
		assetRegex: /^(?:Winslopr\-\d+\.\d+\.\d+\-win\-x64\.zip)$/i,
	},
});
