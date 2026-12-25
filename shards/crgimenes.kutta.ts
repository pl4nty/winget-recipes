export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crgimenes',
		repo: 'kutta',
		method: 'api-sort',
		kind: 'all',
	},
	urls: [
		'https://github.com/crgimenes/kutta/releases/download/{github.rawTag}/kutta-windows-amd64.exe',
		'https://github.com/crgimenes/kutta/releases/download/{github.rawTag}/kutta-windows-arm64.exe',
	],
});
