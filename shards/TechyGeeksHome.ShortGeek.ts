export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'ShortGeek',
	},
	urls: [
		'https://github.com/techygeekshome/ShortGeek/releases/download/v{version}/ShortGeekSetup.exe',
	],
});
