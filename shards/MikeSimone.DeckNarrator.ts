export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mikesimone',
		repo: 'deck-narrator',
	},
	urls: [
		'https://github.com/mikesimone/deck-narrator/releases/download/v{version}/deck-narrator-{version}-x64.msi',
	],
});
