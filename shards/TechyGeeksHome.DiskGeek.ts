export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'DiskGeek',
	},
	urls: [
		'https://github.com/techygeekshome/DiskGeek/releases/download/v{version}/DiskGeekSetup.exe',
	],
});
