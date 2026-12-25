export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'ReelGeek',
	},
	urls: [
		'https://github.com/techygeekshome/ReelGeek/releases/download/v{version}/ReelGeekSetup.exe',
	],
});
