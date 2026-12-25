export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'natthasath',
		repo: 'habitctl',
	},
	urls: ['https://github.com/natthasath/habitctl/releases/download/{github.rawTag}/habitctl.exe'],
});
