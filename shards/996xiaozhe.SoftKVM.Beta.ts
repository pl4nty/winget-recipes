export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '996xiaozhe',
		repo: 'softKVM',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/996xiaozhe/softKVM/releases/download/{github.rawTag}/SoftKVM_{version}_x64-setup.exe',
	],
});
