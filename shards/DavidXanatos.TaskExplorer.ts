export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DavidXanatos',
		repo: 'TaskExplorer',
	},
	urls: [
		'https://github.com/DavidXanatos/TaskExplorer/releases/download/{github.rawTag}/TaskExplorer-v{version}.exe',
	],
});
