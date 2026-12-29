export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TarasMazepa',
		repo: 'stax',
	},
	urls: [
		'https://github.com/TarasMazepa/stax/releases/download/{version}/windows-x64.zip',
	],
});
