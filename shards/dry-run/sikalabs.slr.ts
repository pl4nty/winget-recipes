export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sikalabs',
		repo: 'slr',
	},
	urls: ['https://github.com/sikalabs/slr/releases/download/v{version}/slr.exe'],
});
