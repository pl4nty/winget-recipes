export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kkaminsk',
		repo: 'FileCommand',
	},
	urls: [
		'https://github.com/kkaminsk/FileCommand/releases/download/{github.rawTag}/FileCommandSetup.exe',
	],
});
