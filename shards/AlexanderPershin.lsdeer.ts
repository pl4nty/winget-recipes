export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlexanderPershin',
		repo: 'lsdeer',
	},
	urls: [
		'https://github.com/AlexanderPershin/lsdeer/releases/download/{github.rawTag}/lsdeer-Setup-{version}.exe',
	],
});
