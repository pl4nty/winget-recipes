export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'DriverGeek',
	},
	urls: [
		'https://github.com/techygeekshome/DriverGeek/releases/download/v{version}/DriverGeekSetup.exe',
	],
});
