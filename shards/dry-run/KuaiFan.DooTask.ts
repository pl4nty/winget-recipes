export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kuaifan',
		repo: 'dootask',
	},
	urls: [
		'https://github.com/kuaifan/dootask/releases/download/v{version}/DooTask-v{version}-win-x64.exe',
		'https://github.com/kuaifan/dootask/releases/download/v{version}/DooTask-v{version}-win-arm64.exe',
	],
});
