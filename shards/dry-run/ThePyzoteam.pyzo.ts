export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pyzo',
		repo: 'pyzo',
	},
	urls: ['https://github.com/pyzo/pyzo/releases/download/v{version}/pyzo-{version}-win64.exe'],
});
