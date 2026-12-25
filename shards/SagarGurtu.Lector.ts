export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sagargurtu',
		repo: 'lector',
	},
	urls: ['https://github.com/sagargurtu/lector/releases/download/{github.rawTag}/LectorSetup.exe'],
});
