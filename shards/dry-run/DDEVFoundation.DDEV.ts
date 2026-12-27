export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ddev',
		repo: 'ddev',
	},
	urls: [
		'https://github.com/ddev/ddev/releases/download/{github.rawTag}/ddev_windows_amd64_installer.v{version}.exe',
		'https://github.com/ddev/ddev/releases/download/{github.rawTag}/ddev_windows_arm64_installer.v{version}.exe',
	],
});
