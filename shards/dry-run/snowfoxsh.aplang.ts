export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snowfoxsh',
		repo: 'aplang',
	},
	urls: ['https://github.com/snowfoxsh/aplang/releases/download/v{version}/aplang.exe'],
});
