export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'learningdog1',
		repo: 'CommandCodeGo-manager',
	},
	urls: [
		'https://github.com/learningdog1/CommandCodeGo-manager/releases/download/v{version}/CommandCodeGo.Manager-Setup-{version}-x64.exe',
		'https://github.com/learningdog1/CommandCodeGo-manager/releases/download/v{version}/CommandCodeGo.Manager-Setup-{version}-arm64.exe',
	],
});
