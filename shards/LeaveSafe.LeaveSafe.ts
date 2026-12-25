export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atakankizilyuce',
		repo: 'LeaveSafe',
	},
	urls: [
		'https://github.com/atakankizilyuce/LeaveSafe/releases/download/{github.rawTag}/leavesafe-windows-amd64.exe',
	],
});
