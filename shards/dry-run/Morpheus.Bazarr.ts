export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bazarr',
		repo: 'bazarr.github.io',
	},
	urls: ['https://github.com/bazarr/bazarr.github.io/releases/download/v{version}/bazarr.zip'],
});
