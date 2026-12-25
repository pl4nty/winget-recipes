export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'SoundGeek',
	},
	urls: [
		'https://github.com/techygeekshome/SoundGeek/releases/download/v{version}/SoundGeekSetup.exe',
	],
});
