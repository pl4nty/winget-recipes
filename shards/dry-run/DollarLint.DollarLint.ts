export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dollarlint',
		repo: 'dollarlint',
	},
	urls: [
		'https://github.com/dollarlint/dollarlint/releases/download/v{version}/dollarlint_{version}_windows_arm64.zip',
		'https://github.com/dollarlint/dollarlint/releases/download/v{version}/dollarlint_{version}_windows_amd64.zip',
	],
});
