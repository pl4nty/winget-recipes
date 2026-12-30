export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'KillerShell',
	},
	urls: [
		'https://github.com/SteveTheKiller/KillerShell/releases/download/v{version}/KillerShell.exe',
	],
});
