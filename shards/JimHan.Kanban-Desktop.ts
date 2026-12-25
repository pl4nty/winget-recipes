export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JimHans',
		repo: 'live2d-kanban-desktop',
	},
	urls: [
		'https://github.com/JimHans/live2d-kanban-desktop/releases/download/{github.rawTag}/Kanban-Desktop.Setup.{version}.exe',
	],
});
