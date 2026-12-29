export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CodeManMike',
		repo: 'the-tube-desktop',
	},
	urls: [
		'https://github.com/CodeManMike/the-tube-desktop/releases/download/v{version}/TheTubeDesktop-Setup-{version}.exe',
	],
});
