export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sunzongzheng',
		repo: 'music',
	},
	urls: [
		'https://github.com/sunzongzheng/music/releases/download/{github.rawTag}/player-{version}-win.exe',
	],
});
