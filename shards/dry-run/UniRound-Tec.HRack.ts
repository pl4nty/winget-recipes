export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UniRound-Tec',
		repo: 'hrack',
	},
	urls: [
		'https://github.com/UniRound-Tec/hrack/releases/download/v{version}/HRack-Setup-{version}.exe',
	],
});
