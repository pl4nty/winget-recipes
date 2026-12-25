export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'LingoGeek',
	},
	urls: [
		'https://github.com/techygeekshome/LingoGeek/releases/download/{github.rawTag}/LingoGeekSetup.exe',
	],
});
