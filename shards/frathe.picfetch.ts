export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'frathe',
		repo: 'picfetch',
	},
	urls: [
		'https://github.com/frathe/picfetch/releases/download/{github.rawTag}/picfetch-windows-amd64.zip',
		'https://github.com/frathe/picfetch/releases/download/{github.rawTag}/picfetch-windows-arm64.zip',
	],
});
