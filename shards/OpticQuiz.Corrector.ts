export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vince-gonzalez',
		repo: 'opticquiz.com',
		tagRegex: /-desktop$/,
	},
	urls: [
		'https://github.com/vince-gonzalez/opticquiz.com/releases/download/{github.rawTag}/OpticQuizCorrector.exe',
	],
});
