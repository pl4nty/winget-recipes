export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mario185',
		repo: 'bonsai',
		tagRegex: /^release_/,
	},
	urls: ['https://github.com/Mario185/bonsai/releases/download/{github.rawTag}/bonsai.exe'],
});
