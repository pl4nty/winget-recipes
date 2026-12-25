export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'persepolisdm',
		repo: 'persepolis',
	},
	urls: [
		'https://github.com/persepolisdm/persepolis/releases/download/{version}/persepolis_{version}.0_windows_64bit.exe',
		'https://github.com/persepolisdm/persepolis/releases/download/{version}/persepolis_{version}.0_windows_arm64.exe',
	],
});
