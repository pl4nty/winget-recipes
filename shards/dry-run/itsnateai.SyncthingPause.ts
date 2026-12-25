export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itsnateai',
		repo: 'syncthingpause',
	},
	urls: [
		'https://github.com/itsnateai/syncthingpause/releases/download/v{version}/SyncthingPause.exe',
	],
});
