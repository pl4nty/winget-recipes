export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'last-hit-aab',
		repo: 'last-hit',
	},
	urls: [
		'https://github.com/last-hit-aab/last-hit/releases/download/{github.rawTag}/last-hit-{version}-win.exe',
	],
});
