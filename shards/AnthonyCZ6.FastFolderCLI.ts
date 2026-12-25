export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnthonyCZ6',
		repo: 'fast-folder-cli',
	},
	urls: [
		'https://github.com/AnthonyCZ6/fast-folder-cli/releases/download/{github.rawTag}/fast-folder-cli-setup.exe',
	],
});
