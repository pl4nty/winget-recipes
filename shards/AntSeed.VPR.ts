export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AntSeed',
		repo: 'antseed',
	},
	urls: [
		'https://github.com/AntSeed/antseed/releases/download/{github.rawTag}/Antseed-Desktop-Setup-{version}.exe',
	],
});
