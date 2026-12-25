export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'igoogolx',
		repo: 'lux',
	},
	urls: [
		'https://github.com/igoogolx/lux/releases/download/v{version}/lux-{version}-x64-windows.exe',
	],
});
