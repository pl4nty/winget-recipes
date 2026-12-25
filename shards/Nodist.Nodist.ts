export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nodists',
		repo: 'nodist',
	},
	urls: [
		'https://github.com/nodists/nodist/releases/download/{github.rawTag}/NodistSetup-{version}.exe',
	],
});
