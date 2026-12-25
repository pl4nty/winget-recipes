export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jmanuelcorral',
		repo: 'squadcenter',
	},
	urls: [
		'https://github.com/jmanuelcorral/squadcenter/releases/download/{github.rawTag}/Squad-Center-Setup-{version}.exe',
	],
});
