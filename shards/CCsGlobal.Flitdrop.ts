export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrFrosas',
		repo: 'flitdrop',
	},
	urls: [
		'https://github.com/MrFrosas/flitdrop/releases/download/{github.rawTag}/Flitdrop-Setup-{version}.exe',
	],
});
