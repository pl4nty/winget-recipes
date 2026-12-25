export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'carvel-dev',
		repo: 'ytt',
	},
	urls: [
		'https://github.com/carvel-dev/ytt/releases/download/v{version}/ytt-windows-amd64.exe',
		'https://github.com/carvel-dev/ytt/releases/download/v{version}/ytt-windows-arm64.exe',
	],
});
