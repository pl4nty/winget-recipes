export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'p6laris',
		repo: 'Void',
	},
	urls: [
		'https://github.com/p6laris/Void/releases/download/{github.rawTag}/void-windows-amd64.zip',
	],
});
