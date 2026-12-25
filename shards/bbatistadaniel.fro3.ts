export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bbatistadaniel',
		repo: 'fro3',
	},
	urls: [
		'https://github.com/bbatistadaniel/fro3/releases/download/{github.rawTag}/FRO3_{version}_x64.exe',
	],
});
