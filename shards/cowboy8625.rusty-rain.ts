export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cowboy8625',
		repo: 'rusty-rain',
	},
	urls: [
		'https://github.com/cowboy8625/rusty-rain/releases/download/{github.rawTag}/x86_64-pc-windows-gnu-rusty-rain-v{version}.exe',
	],
});
