export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'speclabs',
		repo: 'devspec',
	},
	urls: ['https://github.com/speclabs/devspec/releases/download/v{version}/devspec.exe'],
});
