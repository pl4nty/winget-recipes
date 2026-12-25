export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'o2sh',
		repo: 'onefetch',
	},
	urls: ['https://github.com/o2sh/onefetch/releases/download/{version}/onefetch-setup.exe'],
});
