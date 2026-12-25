export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'techygeekshome',
		repo: 'TranscribeGeek',
	},
	urls: [
		'https://github.com/techygeekshome/TranscribeGeek/releases/download/{github.rawTag}/TranscribeGeekSetup.exe',
	],
});
