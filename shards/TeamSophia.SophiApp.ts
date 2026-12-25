export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'farag2',
		repo: 'SophiApp-for-Windows',
	},
	urls: [
		'https://github.com/farag2/SophiApp-for-Windows/releases/download/{github.rawTag}/SophiApp.zip',
	],
});
