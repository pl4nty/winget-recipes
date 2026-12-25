export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fsprojects',
		repo: 'Paket',
	},
	urls: ['https://github.com/fsprojects/Paket/releases/download/{github.rawTag}/paket.exe'],
});
