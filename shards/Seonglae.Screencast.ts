export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seonglae',
		repo: 'screencast',
	},
	urls: ['https://github.com/seonglae/screencast/releases/download/{github.rawTag}/Screencast.exe'],
});
