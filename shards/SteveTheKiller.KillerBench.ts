export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'KillerBench',
	},
	urls: [
		'https://github.com/SteveTheKiller/KillerBench/releases/download/v{version}/KillerBench.exe',
	],
});
