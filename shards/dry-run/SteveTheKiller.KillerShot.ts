export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'KillerShot',
	},
	urls: [
		'https://github.com/SteveTheKiller/KillerShot/releases/download/v{version}/KillerShot.exe',
	],
});
