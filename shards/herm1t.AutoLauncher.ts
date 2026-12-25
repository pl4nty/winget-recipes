export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'herm1t0',
		repo: 'AutoLauncher',
	},
	urls: [
		'https://github.com/herm1t0/AutoLauncher/releases/download/{github.rawTag}/AutoLauncher.msi',
	],
});
