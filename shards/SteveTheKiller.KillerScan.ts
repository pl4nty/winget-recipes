export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'KillerScan',
	},
	urls: [
		'https://github.com/SteveTheKiller/KillerScan/releases/download/v{version}/KillerScan.exe',
	],
});
