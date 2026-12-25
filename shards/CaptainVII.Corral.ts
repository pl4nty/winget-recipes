export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Captain-VII',
		repo: 'Corral',
	},
	urls: [
		'https://github.com/Captain-VII/Corral/releases/download/{github.rawTag}/Corral.msi',
		'https://github.com/Captain-VII/Corral/releases/download/{github.rawTag}/Corral-arm64.msi',
	],
});
