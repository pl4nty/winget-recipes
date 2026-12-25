export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MartialBE',
		repo: 'one-hub',
	},
	urls: ['https://github.com/MartialBE/one-hub/releases/download/v{version}/one-api.exe'],
});
