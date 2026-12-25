export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StarGazer1258',
		repo: 'BeatDrop',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/StarGazer1258/BeatDrop/releases/download/{github.rawTag}/beatdrop-setup-{version}.exe',
	],
});
