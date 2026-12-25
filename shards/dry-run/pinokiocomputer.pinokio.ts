export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pinokiocomputer',
		repo: 'pinokio',
	},
	urls: ['https://github.com/pinokiocomputer/pinokio/releases/download/v{version}/Pinokio.exe'],
});
