export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rinflow-dev',
		repo: 'rinflow-windows',
	},
	urls: [
		'https://github.com/rinflow-dev/rinflow-windows/releases/download/v{version}/Rinflow-Setup-{version}-x64.exe',
		'https://github.com/rinflow-dev/rinflow-windows/releases/download/v{version}/Rinflow-Setup-{version}-arm64.exe',
	],
});
