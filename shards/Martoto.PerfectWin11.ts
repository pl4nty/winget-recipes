export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Martoto',
		repo: 'perfect-win11',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/Martoto/perfect-win11/releases/download/{github.rawTag}/PerfectWin11-{version}-Setup.exe',
	],
});
