export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AutomatedLab',
		repo: 'AutomatedLab',
	},
	urls: [
		'https://github.com/AutomatedLab/AutomatedLab/releases/download/{github.rawTag}/AutomatedLab.msi',
	],
});
