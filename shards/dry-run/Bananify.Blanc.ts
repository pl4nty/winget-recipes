export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bnfy',
		repo: 'blanc',
	},
	urls: ['https://github.com/bnfy/blanc/releases/download/v{version}/Blanc-Setup-{version}.exe'],
});
