export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'CleanGeek',
	},
	urls: [
		'https://github.com/techygeekshome/CleanGeek/releases/download/v{version}/CleanGeekSetup.exe',
	],
});
