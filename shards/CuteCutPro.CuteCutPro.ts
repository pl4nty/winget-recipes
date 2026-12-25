export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MDIsmatullah',
		repo: 'CuteCut-Pro',
	},
	urls: [
		'https://github.com/MDIsmatullah/CuteCut-Pro/releases/download/{github.rawTag}/CuteCut.Pro.Setup.{version}.exe',
	],
});
