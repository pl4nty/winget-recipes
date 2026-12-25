export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flyhunterl',
		repo: 'flymd',
	},
	urls: [
		'https://github.com/flyhunterl/flymd/releases/download/v{version}/flymd_{version}_x64-setup.exe',
	],
});
