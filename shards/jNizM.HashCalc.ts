export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jNizM',
		repo: 'HashCalc',
	},
	urls: ['https://github.com/jNizM/HashCalc/releases/download/{github.rawTag}/HashCalc.exe'],
});
