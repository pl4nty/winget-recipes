export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'masonhuemmer',
		repo: 'dops',
	},
	urls: [
		'https://github.com/masonhuemmer/dops/releases/download/v{version}/dops_{version}_windows_amd64.zip',
		'https://github.com/masonhuemmer/dops/releases/download/v{version}/dops_{version}_windows_arm64.zip',
	],
});
