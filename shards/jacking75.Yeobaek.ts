export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jacking75',
		repo: 'Yeobaek',
	},
	urls: ['https://github.com/jacking75/Yeobaek/releases/download/{github.rawTag}/Yeobaek.exe'],
});
