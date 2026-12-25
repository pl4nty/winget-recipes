export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kalmix',
		repo: 'askey-cli',
	},
	urls: ['https://github.com/kalmix/askey-cli/releases/download/{github.rawTag}/askey.exe'],
});
