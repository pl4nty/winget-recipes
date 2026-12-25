export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cwensley',
		repo: 'pablodraw',
		tagRegex: /-beta$/,
	},
	urls: [
		'https://github.com/cwensley/pablodraw/releases/download/{github.rawTag}/PabloDraw-win-x64.msi',
		'https://github.com/cwensley/pablodraw/releases/download/{github.rawTag}/PabloDraw-win-arm64.msi',
	],
});
