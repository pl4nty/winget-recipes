export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vladelaina',
		repo: 'Catime',
	},
	urls: ['https://github.com/vladelaina/Catime/releases/download/v{version}/catime_{version}.exe'],
});
