export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Divya-Darshan',
		repo: 'fad',
		method: 'api-list',
		kind: 'all',
	},
	urls: ['https://github.com/Divya-Darshan/fad/releases/download/{github.rawTag}/fad.exe'],
});
