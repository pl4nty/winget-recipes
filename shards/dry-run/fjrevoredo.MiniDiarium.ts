export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fjrevoredo',
		repo: 'mini-diarium',
	},
	urls: [
		'https://github.com/fjrevoredo/mini-diarium/releases/download/v{version}/Mini-Diarium-{version}-windows.exe',
	],
});
