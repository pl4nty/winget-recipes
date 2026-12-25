export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'espeak-ng',
		repo: 'espeak-ng',
	},
	urls: ['https://github.com/espeak-ng/espeak-ng/releases/download/{github.rawTag}/espeak-ng.msi'],
});
