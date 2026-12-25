export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NoaSansH',
		repo: 'Thermalyn',
	},
	urls: [
		'https://github.com/NoaSansH/Thermalyn/releases/download/{github.rawTag}/Thermalyn-Setup-{version}.exe',
	],
});
