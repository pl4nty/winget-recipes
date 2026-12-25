export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sorokin-vladimir',
		repo: 'tele',
	},
	urls: [
		'https://github.com/sorokin-vladimir/tele/releases/download/v{version}/tele_windows_arm64.zip',
		'https://github.com/sorokin-vladimir/tele/releases/download/v{version}/tele_windows_amd64.zip',
	],
});
