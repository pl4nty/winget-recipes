export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tbphp',
		repo: 'gpt-load',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/tbphp/gpt-load/releases/download/{github.rawTag}/gpt-load-windows-setup.exe',
	],
});
