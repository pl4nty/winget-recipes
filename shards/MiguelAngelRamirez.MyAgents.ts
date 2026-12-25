export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'miguelangelxramirez',
		repo: 'MyAgents',
	},
	urls: [
		'https://github.com/miguelangelxramirez/MyAgents/releases/download/{github.rawTag}/MyAgents.exe',
	],
});
