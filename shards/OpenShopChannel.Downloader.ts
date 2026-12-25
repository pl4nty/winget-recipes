export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dhtdht020',
		repo: 'osc-dl',
	},
	urls: ['https://github.com/dhtdht020/osc-dl/releases/download/{version}/oscdl-installer.exe'],
});
