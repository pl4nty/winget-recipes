export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cyanreg',
		repo: 'cyanrip',
	},
	urls: ['https://github.com/cyanreg/cyanrip/releases/download/{github.rawTag}/cyanrip-win64.exe'],
});
