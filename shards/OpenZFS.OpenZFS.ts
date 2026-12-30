export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openzfsonwindows',
		repo: 'openzfs',
		tagRegex: /^zfswin-/,
	},
	urls: [
		'https://github.com/openzfsonwindows/openzfs/releases/download/{github.rawTag}/OpenZFSOnWindows-{version}.exe',
		'https://github.com/openzfsonwindows/openzfs/releases/download/{github.rawTag}/OpenZFSOnWindows-ARM64-{version}.exe',
	],
});
