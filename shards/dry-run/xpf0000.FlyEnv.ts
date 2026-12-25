export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xpf0000',
		repo: 'FlyEnv',
	},
	urls: [
		'https://github.com/xpf0000/FlyEnv/releases/download/v{version}/FlyEnv-Setup-{version}.exe',
	],
});
