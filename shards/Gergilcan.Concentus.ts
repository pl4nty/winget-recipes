export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gergilcan',
		repo: 'concentus',
	},
	urls: [
		'https://github.com/Gergilcan/concentus/releases/download/{github.rawTag}/Concentus-Setup-{version}.exe',
	],
});
