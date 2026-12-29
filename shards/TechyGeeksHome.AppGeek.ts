export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'AppGeek',
	},
	urls: [
		'https://github.com/techygeekshome/AppGeek/releases/download/v{version}/AppGeekSetup.exe',
	],
});
