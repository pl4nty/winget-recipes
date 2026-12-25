export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'AuthGeek',
	},
	urls: [
		'https://github.com/techygeekshome/AuthGeek/releases/download/v{version}/AuthGeekSetup.exe',
	],
});
