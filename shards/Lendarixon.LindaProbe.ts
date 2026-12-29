export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lendarixon',
		repo: 'Linda-Probe',
	},
	urls: [
		'https://github.com/Lendarixon/Linda-Probe/releases/download/v{version}/LindaProbe-Setup-{version}.exe',
	],
});
