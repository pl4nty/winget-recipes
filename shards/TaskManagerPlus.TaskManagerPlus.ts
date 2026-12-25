export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tombanaszek1-sketch',
		repo: 'TaskManagerPlus',
	},
	urls: [
		'https://github.com/tombanaszek1-sketch/TaskManagerPlus/releases/download/{github.rawTag}/TaskManagerPlus-{version}.exe',
	],
});
