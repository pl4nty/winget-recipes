export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luapp',
		repo: 'ToDo',
	},
	urls: [
		'https://github.com/luapp/ToDo/releases/download/{github.rawTag}/To-Do-Setup-{version}.exe',
	],
});
