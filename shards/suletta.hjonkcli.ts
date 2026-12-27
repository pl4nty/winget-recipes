export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seulleta',
		repo: 'hjonkcli',
		tagRegex: /(?<=^v?\d+\.\d+)\.(?=\d+$)/,
	},
	urls: ['https://github.com/seulleta/hjonkcli/releases/download/{github.rawTag}/hjonkcli.exe'],
});
