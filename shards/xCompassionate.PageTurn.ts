export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xCompassionate',
		repo: 'PageTurn',
	},
	urls: [
		'https://github.com/xCompassionate/PageTurn/releases/download/v{version}/PageTurn-win.zip',
	],
});
