export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'afractal',
		repo: 'twittertron-app',
	},
	urls: [
		'https://github.com/afractal/twittertron-app/releases/download/{github.rawTag}/twittertron-setup-win-v{version}.exe',
	],
});
