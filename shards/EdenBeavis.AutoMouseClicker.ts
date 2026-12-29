export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EdenBeavis',
		repo: 'AutoMouseClicker',
	},
	urls: [
		'https://github.com/EdenBeavis/AutoMouseClicker/releases/download/v{version}/AutoMouseClicker.exe',
	],
});
